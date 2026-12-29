package com.paco.drive.features.auth.service;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.features.admin.entity.AccountEntity;
import com.paco.drive.features.admin.repository.AccountRepository;
import com.paco.drive.features.auth.error.AccountDisabledPacoException;
import com.paco.drive.features.auth.error.InvalidCredentialsPacoException;
import com.paco.drive.infrastructure.crypto.Argon2idPasswordHasher;
import jakarta.enterprise.context.ApplicationScoped;
import java.nio.charset.StandardCharsets;
import java.text.Normalizer;
import java.util.Locale;
import java.util.Optional;
import lombok.RequiredArgsConstructor;

/**
 * Checks a username and password at login, without revealing whether the username exists.
 */
@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class AuthCredentialsService {

    /**
     * Argon2id hash of a random secret nobody knows, with the same parameters as real hashes. An unknown username is
     * checked against it, so it takes as long as a known one: the response time does not reveal which usernames exist.
     */
    private static final String UNKNOWN_USERNAME_HASH =
        "$argon2id$v=19$m=65536,t=3,p=4$dBFKcbWr93dMNrBU+8ftDA$MdYyg/9mkYPDgwDh2mVNULP6dlVRNoCm2ES1s3K9IHI";

    private final AccountRepository accountRepository;
    private final Argon2idPasswordHasher passwordHasher;

    /** {@code ACCOUNT_DISABLED} only after the password matches: otherwise it would reveal that the account exists. */
    public AccountEntity check(String username, String password) {
        String normalizedPassword = Normalizer.normalize(password, Normalizer.Form.NFC);
        Optional<AccountEntity> found = findAccount(username);
        if (found.isEmpty()) {
            passwordHasher.verify(UNKNOWN_USERNAME_HASH, normalizedPassword);
            throw new InvalidCredentialsPacoException();
        }

        AccountEntity account = found.get();
        boolean passwordMatches = passwordHasher.verify(account.getPasswordHash(), normalizedPassword);
        if (!passwordMatches) {
            throw new InvalidCredentialsPacoException();
        }
        if (account.getDisabled()) {
            throw new AccountDisabledPacoException();
        }
        return account;
    }

    /** Usernames are stored in lowercase ASCII: {@code Mike} matches, a username with other characters never does. */
    private Optional<AccountEntity> findAccount(String username) {
        boolean ascii = StandardCharsets.US_ASCII.newEncoder().canEncode(username);
        if (!ascii) {
            return Optional.empty();
        }

        String lowercase = username.toLowerCase(Locale.ROOT);
        Optional<AccountEntity> account = accountRepository.findByUsername(lowercase);
        return account;
    }
}

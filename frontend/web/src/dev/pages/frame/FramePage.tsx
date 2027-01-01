import { AppFrame, AppHeader, Button, Heading, SideNav, Stack, Text } from "@paco/ui";
import { useEffect, useState } from "react";
import * as styles from "./FramePage.css";

const PARAGRAPHS = Array.from({ length: 40 }, (_, index) => `Paragraph ${index + 1}: the page scrolls under the header.`);

// The frame alone, for the owner to try at every width. A development page, so its text is not translated.
export const FramePage = () => {
  const [hash, setHash] = useState(window.location.hash || "#drive");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    // The app closes the menu whenever it shows something new, however it got there.
    const follow = () => {
      setHash(window.location.hash);
      setIsMenuOpen(false);
    };
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, []);

  return (
  <AppFrame isMenuOpen={isMenuOpen} onMenuOpenChange={setIsMenuOpen} data-testid="frame">
    <AppFrame.Header>
      <AppHeader
        brand={<Text as="span">Paco Drive</Text>}
        search={<div className={styles.search}>Search your drive</div>}
        actions={<Button kind="ghost" icon="user" label="Account" />}
        progress={<div className={styles.line} />}
      />
    </AppFrame.Header>

    <AppFrame.Side openLabel="Menu" closeLabel="Close menu" data-testid="side">
      <SideNav footer={<Text tone="secondary">312.4 GB of 1 TB used</Text>}>
        <SideNav.Item href="#drive" icon="home" isCurrent={hash === "#drive"}>My drive</SideNav.Item>
        <SideNav.Item href="#transfers" detail="42%" hasAlert isCurrent={hash === "#transfers"}>Transfers</SideNav.Item>
        <SideNav.Item href="#links" isCurrent={hash === "#links"}>Links</SideNav.Item>
        <SideNav.Item href="#trash" isCurrent={hash === "#trash"}>Trash</SideNav.Item>
      </SideNav>
    </AppFrame.Side>

    <AppFrame.Content data-testid="content">
      <Stack gap={5}>
        <Heading level={1}>My drive</Heading>
        <a href="#links">A link in the content to Links</a>
        {PARAGRAPHS.map((text) => <Text key={text}>{text}</Text>)}
      </Stack>
    </AppFrame.Content>
  </AppFrame>
  );
};

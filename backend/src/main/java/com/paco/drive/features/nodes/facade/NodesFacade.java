package com.paco.drive.features.nodes.facade;

import com.paco.drive.common.logging.Logged;
import com.paco.drive.common.security.CurrentSession;
import com.paco.drive.common.security.VerifiedSession;
import com.paco.drive.features.nodes.dto.response.DtoNodeDetailResponse;
import com.paco.drive.features.nodes.mapper.NodesMapper;
import com.paco.drive.features.nodes.model.NodeChain;
import com.paco.drive.features.nodes.service.NodesAccessService;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;

@Logged
@ApplicationScoped
@RequiredArgsConstructor
public class NodesFacade {

    private final CurrentSession currentSession;
    private final NodesAccessService nodesAccessService;
    private final NodesMapper nodesMapper;

    @Transactional
    public DtoNodeDetailResponse getNode(String nodeId) {
        VerifiedSession caller = currentSession.getVerifiedSession();
        NodeChain chain = nodesAccessService.requireVisible(nodeId, caller);

        DtoNodeDetailResponse response = nodesMapper.toNodeDetailResponse(chain);
        return response;
    }
}

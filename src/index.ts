import * as xb from 'xrblocks';
import {PortfolioShell} from './web/PortfolioShell.ts';
import {SpatialPortfolioScene} from './xr/SpatialPortfolioScene.ts';

async function bootstrap(): Promise<void> {
  const rootEl = document.getElementById('root');
  if (!rootEl) return;

  let portfolioShell!: PortfolioShell;

  const spatialScene = new SpatialPortfolioScene({
    onSpatialSessionChange: (active) => {
      portfolioShell.setSpatialModeActive(active);
    },
    onTopologyNodeChange: (nodeId) => {
      portfolioShell.syncSelectedNode(nodeId);
    },
  });

  portfolioShell = new PortfolioShell(rootEl, {
    onSelectTopologyNode: (nodeId) => {
      spatialScene.selectTopologyNodeById(nodeId);
    },
    onSimulateFlow: () => {
      spatialScene.triggerTopologyBurst();
    },
    onEnterSpatialMode: async () => {
      portfolioShell.setSpatialModeActive(true);
      const xrSupported = xb.core.webXRSessionManager?.isXRSupported?.() === true;
      if (xrSupported) {
        try {
          await xb.core.webXRSessionManager?.startSession();
          return;
        } catch {
          // Fall back to the desktop simulator if WebXR session entry declines.
        }
      }
      await xb.core.startSimulator();
    },
    onExitSpatialMode: () => {
      if (xb.core.webXRSessionManager?.currentSession) {
        void xb.core.webXRSessionManager.endSession();
      }
      portfolioShell.setSpatialModeActive(false);
    },
  });

  portfolioShell.mount();

  const options = new xb.Options();
  options.setAppTitle('Smart Nakamoura');
  options.setAppDescription(
    'Backend Software Engineer — Fintech, Payment Infrastructure, APIs & Distributed Systems.'
  );
  options.xrButton.enabled = false;
  options.enableReticles();
  options.reticles.enabled = true;
  options.enableVR();

  xb.add(spatialScene);
  await xb.init(options);
}

document.addEventListener('DOMContentLoaded', () => {
  void bootstrap();
});

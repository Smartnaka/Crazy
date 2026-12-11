import * as THREE from 'three';
import * as xb from 'xrblocks';
import {
  FEATURED_PROJECTS,
  PHILOSOPHY_PRINCIPLES,
  PROFILE,
  TOPOLOGY_NODES,
} from '../data/portfolioData.ts';
import type {TopologyNode} from '../types.ts';
import {PaymentTopologyVisual} from './PaymentTopologyVisual.ts';

interface SpatialSceneHandlers {
  onSpatialSessionChange?: (active: boolean) => void;
  onTopologyNodeChange?: (nodeId: string) => void;
}

export class SpatialPortfolioScene extends xb.Script {
  private topology!: PaymentTopologyVisual;
  private projectIndex = 0;

  private nodeTitle!: xb.UIText;
  private nodeMeta!: xb.UIText;
  private nodeSummary!: xb.UIText;

  private projectImage!: xb.UIImage;
  private projectTitle!: xb.UIText;
  private projectCategory!: xb.UIText;
  private projectDescription!: xb.UIText;
  private projectStack!: xb.UIText;
  private projectCounter!: xb.UIText;

  private exitWebButton!: xb.UIButton;
  private readonly handlers: SpatialSceneHandlers;

  constructor(handlers: SpatialSceneHandlers = {}) {
    super();
    this.handlers = handlers;
  }

  init(): void {
    xb.ui.theme = 'grayGlass';
    this.addLights();

    const anchorGroup = new THREE.Group();
    anchorGroup.position.set(0, 1.48, -1.35);
    this.add(anchorGroup);

    this.topology = new PaymentTopologyVisual((node) => {
      this.updateInspector(node);
      this.handlers.onTopologyNodeChange?.(node.id);
    });
    this.topology.position.set(0, 0.22, -1.25);
    this.add(this.topology);

    const inspectorCard = this.createInspectorCard();
    inspectorCard.position.set(0, 1.06, -1.18);
    this.add(inspectorCard);

    const profileCard = this.createProfileCard();
    profileCard.position.set(-0.92, 1.46, -1.16);
    profileCard.rotation.y = 0.34;
    this.add(profileCard);

    const projectsCard = this.createProjectsCard();
    projectsCard.position.set(0.92, 1.46, -1.16);
    projectsCard.rotation.y = -0.34;
    this.add(projectsCard);

    this.updateInspector(TOPOLOGY_NODES[0]);
    this.renderProject(0);
  }

  private addLights(): void {
    this.add(new THREE.HemisphereLight(0xf4f4f5, 0x18181b, 2.4));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(1.5, 4, 2);
    this.add(keyLight);

    const accentLight = new THREE.PointLight(0x10b981, 1.6, 5);
    accentLight.position.set(0, 1.8, -1.1);
    this.add(accentLight);
  }

  private createInspectorCard(): xb.UICard {
    this.nodeTitle = new xb.UIText({
      text: TOPOLOGY_NODES[0].label,
      style: {fontSize: 22, fontWeight: 'bold', color: '#fafafa'},
    });
    this.nodeMeta = new xb.UIText({
      text: `${TOPOLOGY_NODES[0].layer} · ${TOPOLOGY_NODES[0].protocol}`,
      style: {fontSize: 13, color: '#34d399'},
    });
    this.nodeSummary = new xb.UIText({
      text: TOPOLOGY_NODES[0].summary,
      style: {fontSize: 15, lineHeight: 1.35, color: '#d4d4d8'},
    });

    this.exitWebButton = new xb.UIButton({
      label: 'Web View',
      icon: 'web',
      style: {flexGrow: 1},
      onClick: () => this.handlers.onSpatialSessionChange?.(false),
    });

    return new xb.UICard({
      size: {width: 0.72, height: 'auto'},
      manipulation: true,
      edge: true,
      style: {
        flexDirection: 'column',
        gap: 10,
        padding: 16,
        backgroundColor: 'rgba(12, 12, 15, 0.92)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
      children: [
        new xb.UIPanel({
          style: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          children: [this.nodeTitle, this.nodeMeta],
        }),
        this.nodeSummary,
        new xb.UIPanel({
          style: {width: '100%', flexDirection: 'row', gap: 10},
          children: [
            new xb.UIButton({
              label: 'Simulate Flow',
              icon: 'bolt',
              style: {flexGrow: 1},
              onClick: () => this.topology.triggerBurst(),
            }),
            this.exitWebButton,
          ],
        }),
        new xb.UIExitButton(),
      ],
    });
  }

  private createProfileCard(): xb.UICard {
    const principles = PHILOSOPHY_PRINCIPLES.map(
      (p) =>
        new xb.UIPanel({
          style: {
            width: '100%',
            flexDirection: 'column',
            gap: 2,
            paddingTop: 8,
            paddingBottom: 8,
            paddingLeft: 10,
            paddingRight: 10,
            backgroundColor: 'rgba(255, 255, 255, 0.04)',
            borderRadius: 10,
          },
          children: [
            new xb.UIText({
              text: `${p.number} — ${p.title}`,
              style: {fontSize: 14, fontWeight: 'bold', color: '#fafafa'},
            }),
          ],
        })
    );

    return new xb.UICard({
      size: {width: 0.66, height: 'auto'},
      manipulation: true,
      edge: true,
      style: {
        flexDirection: 'column',
        gap: 12,
        padding: 18,
        backgroundColor: 'rgba(12, 12, 15, 0.92)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
      children: [
        new xb.UIPanel({
          style: {
            width: '100%',
            flexDirection: 'row',
            alignItems: 'center',
            gap: 14,
          },
          children: [
            new xb.UIImage({
              src: PROFILE.portrait,
              ariaLabel: PROFILE.name,
              style: {
                width: 64,
                height: 64,
                borderRadius: 32,
                objectFit: 'cover',
              },
            }),
            new xb.UIPanel({
              style: {flexDirection: 'column', gap: 2, flexGrow: 1},
              children: [
                new xb.UIText({
                  text: PROFILE.name,
                  style: {fontSize: 22, fontWeight: 'bold', color: '#fafafa'},
                }),
                new xb.UIText({
                  text: `${PROFILE.title} · ${PROFILE.location}`,
                  style: {fontSize: 14, color: '#34d399'},
                }),
              ],
            }),
          ],
        }),
        new xb.UIText({
          text: PROFILE.intro,
          style: {fontSize: 15, lineHeight: 1.4, color: '#e4e4e7'},
        }),
        new xb.UIText({
          text: 'How I Think About Engineering',
          style: {fontSize: 14, fontWeight: 'bold', color: '#a1a1aa'},
        }),
        ...principles,
      ],
    });
  }

  private createProjectsCard(): xb.UICard {
    this.projectCounter = new xb.UIText({
      text: '1 / 4',
      style: {fontSize: 13, color: '#a1a1aa'},
    });
    this.projectImage = new xb.UIImage({
      src: FEATURED_PROJECTS[0].image,
      ariaLabel: FEATURED_PROJECTS[0].title,
      style: {
        width: '100%',
        height: 165,
        objectFit: 'cover',
        borderRadius: 12,
      },
    });
    this.projectTitle = new xb.UIText({
      text: FEATURED_PROJECTS[0].title,
      style: {fontSize: 22, fontWeight: 'bold', color: '#fafafa'},
    });
    this.projectCategory = new xb.UIText({
      text: FEATURED_PROJECTS[0].category,
      style: {fontSize: 13, color: '#34d399'},
    });
    this.projectDescription = new xb.UIText({
      text: FEATURED_PROJECTS[0].description,
      style: {fontSize: 15, lineHeight: 1.35, color: '#d4d4d8'},
    });
    this.projectStack = new xb.UIText({
      text: FEATURED_PROJECTS[0].stack.join(' · '),
      style: {fontSize: 13, color: '#a1a1aa'},
    });

    return new xb.UICard({
      size: {width: 0.68, height: 'auto'},
      manipulation: true,
      edge: true,
      style: {
        flexDirection: 'column',
        gap: 12,
        padding: 18,
        backgroundColor: 'rgba(12, 12, 15, 0.92)',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
      },
      children: [
        new xb.UIPanel({
          style: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          children: [
            new xb.UIText({
              text: 'Featured Projects',
              style: {fontSize: 14, fontWeight: 'bold', color: '#a1a1aa'},
            }),
            this.projectCounter,
          ],
        }),
        this.projectImage,
        new xb.UIPanel({
          style: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          },
          children: [this.projectTitle, this.projectCategory],
        }),
        this.projectDescription,
        this.projectStack,
        new xb.UIPanel({
          style: {width: '100%', flexDirection: 'row', gap: 10},
          children: [
            new xb.UIButton({
              label: 'Previous',
              icon: 'arrow_back',
              style: {flexGrow: 1},
              onClick: () => this.renderProject(this.projectIndex - 1),
            }),
            new xb.UIButton({
              label: 'Next',
              icon: 'arrow_forward',
              style: {flexGrow: 1},
              onClick: () => this.renderProject(this.projectIndex + 1),
            }),
          ],
        }),
      ],
    });
  }

  private renderProject(index: number): void {
    this.projectIndex =
      (index + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    const project = FEATURED_PROJECTS[this.projectIndex];
    this.projectImage.src = project.image;
    this.projectTitle.text = project.title;
    this.projectCategory.text = project.category;
    this.projectDescription.text = project.description;
    this.projectStack.text = project.stack.join(' · ');
    this.projectCounter.text = `${this.projectIndex + 1} / ${FEATURED_PROJECTS.length}`;
  }

  selectTopologyNodeById(nodeId: string): void {
    const node = TOPOLOGY_NODES.find((item) => item.id === nodeId);
    if (!node) return;
    this.topology?.selectNode(node.id);
    this.updateInspector(node);
  }

  triggerTopologyBurst(): void {
    this.topology?.triggerBurst();
  }

  private updateInspector(node: TopologyNode): void {
    if (!this.nodeTitle) return;
    this.nodeTitle.text = node.label;
    this.nodeMeta.text = `${node.layer} · ${node.protocol}`;
    this.nodeSummary.text = node.summary;
  }

  onSimulatorStarted(): void {
    this.handlers.onSpatialSessionChange?.(true);
  }

  onXRSessionStarted(): void {
    this.handlers.onSpatialSessionChange?.(true);
  }

  onXRSessionEnded(): void {
    this.handlers.onSpatialSessionChange?.(false);
  }
}

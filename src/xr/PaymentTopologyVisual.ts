import * as THREE from 'three';
import * as xb from 'xrblocks';
import {TOPOLOGY_NODES} from '../data/portfolioData.ts';
import type {TopologyNode} from '../types.ts';

const EMERALD_HEX = 0x10b981;
const SLATE_NODE_HEX = 0x27272a;
const HOVER_HEX = 0x52525b;

class TopologyNodeMesh extends xb.MeshScript {
  readonly nodeData: TopologyNode;
  private readonly onNodeSelect: (node: TopologyNode) => void;
  private hovered = false;
  private selected = false;
  private targetScale = 1;
  private ringMesh: THREE.Mesh<THREE.RingGeometry, THREE.MeshBasicMaterial>;

  constructor(
    nodeData: TopologyNode,
    geometry: THREE.BufferGeometry,
    ringGeometry: THREE.RingGeometry,
    onNodeSelect: (node: TopologyNode) => void
  ) {
    const material = new THREE.MeshStandardMaterial({
      color: SLATE_NODE_HEX,
      metalness: 0.45,
      roughness: 0.28,
      emissive: 0x09090b,
      emissiveIntensity: 0.35,
    });
    super(geometry, material);
    this.nodeData = nodeData;
    this.onNodeSelect = onNodeSelect;
    this.name = `Topology node: ${nodeData.label}`;
    this.position.set(...nodeData.position);

    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x3f3f46,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });
    this.ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
    this.ringMesh.xb = {pointerEvents: 'none'};
    this.ringMesh.rotation.x = Math.PI / 2;
    this.add(this.ringMesh);

    const labelCard = new xb.UICard({
      size: {width: 0.34, height: 'auto'},
      anchorY: 'bottom',
      pointerEvents: 'none',
      style: {
        paddingTop: 6,
        paddingBottom: 6,
        paddingLeft: 10,
        paddingRight: 10,
        borderRadius: 10,
        backgroundColor: 'rgba(17, 17, 20, 0.92)',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.12)',
      },
      children: [
        new xb.UIText({
          text: nodeData.label,
          pointerEvents: 'none',
          style: {
            fontSize: 18,
            fontWeight: 'bold',
            color: '#fafafa',
            textAlign: 'center',
          },
        }),
      ],
    });
    labelCard.position.set(0, 0.09, 0);
    labelCard.add(new xb.FaceCamera({mode: 'spherical', smoothing: 1}));
    this.add(labelCard);
  }

  setSelected(selected: boolean): void {
    this.selected = selected;
    this.syncAppearance();
  }

  onHoverEnter(event: xb.HoverEvent): void {
    this.hovered = true;
    this.syncAppearance();
    event.stopPropagation();
  }

  onHoverExit(event: xb.HoverEvent): void {
    this.hovered = false;
    this.syncAppearance();
    event.stopPropagation();
  }

  onObjectSelectStart(event: xb.SelectEvent): void {
    event.stopGlobalPropagation();
    this.onNodeSelect(this.nodeData);
    event.stopPropagation();
  }

  private syncAppearance(): void {
    const mat = this.material as THREE.MeshStandardMaterial;
    if (this.selected) {
      mat.color.setHex(EMERALD_HEX);
      mat.emissive.setHex(0x064e3b);
      mat.emissiveIntensity = 0.8;
      this.ringMesh.material.color.setHex(0x34d399);
      this.ringMesh.material.opacity = 0.95;
      this.targetScale = 1.24;
    } else if (this.hovered) {
      mat.color.setHex(HOVER_HEX);
      mat.emissive.setHex(0x18181b);
      mat.emissiveIntensity = 0.5;
      this.ringMesh.material.color.setHex(0xa1a1aa);
      this.ringMesh.material.opacity = 0.85;
      this.targetScale = 1.12;
    } else {
      mat.color.setHex(SLATE_NODE_HEX);
      mat.emissive.setHex(0x09090b);
      mat.emissiveIntensity = 0.3;
      this.ringMesh.material.color.setHex(0x3f3f46);
      this.ringMesh.material.opacity = 0.6;
      this.targetScale = 1.0;
    }
  }

  update(): void {
    const dt = xb.getDeltaTime();
    const s = THREE.MathUtils.lerp(
      this.scale.x,
      this.targetScale,
      Math.min(1, dt * 10)
    );
    this.scale.setScalar(s);
    this.rotation.y += dt * (this.selected ? 0.85 : 0.25);
  }

  dispose(): void {
    (this.material as THREE.Material).dispose();
    this.ringMesh.material.dispose();
  }
}

interface PacketTraveler {
  mesh: THREE.Mesh<THREE.SphereGeometry, THREE.MeshBasicMaterial>;
  curve: THREE.CatmullRomCurve3;
  progress: number;
  speed: number;
}

const EDGES: [string, string][] = [
  ['gateway', 'idempotency'],
  ['idempotency', 'paystack'],
  ['paystack', 'webhook'],
  ['webhook', 'ledger'],
  ['idempotency', 'redis'],
  ['gateway', 'redis'],
  ['redis', 'ledger'],
];

export class PaymentTopologyVisual extends xb.Script {
  private nodeGeometry = new THREE.OctahedronGeometry(0.055, 1);
  private ringGeometry = new THREE.RingGeometry(0.072, 0.082, 32);
  private packetGeometry = new THREE.SphereGeometry(0.015, 16, 16);
  private lineMaterial = new THREE.LineBasicMaterial({
    color: 0x3f3f46,
    transparent: true,
    opacity: 0.72,
  });
  private packetMaterial = new THREE.MeshBasicMaterial({
    color: 0x34d399,
  });

  private nodeMeshes = new Map<string, TopologyNodeMesh>();
  private curves: THREE.CatmullRomCurve3[] = [];
  private lineObjects: THREE.Line[] = [];
  private packets: PacketTraveler[] = [];
  private burstMultiplier = 1;
  private burstDecay = 0;
  private readonly onNodeSelected: (node: TopologyNode) => void;

  constructor(onNodeSelected: (node: TopologyNode) => void) {
    super();
    this.onNodeSelected = onNodeSelected;
    this.name = 'Distributed payment topology';
  }

  init(): void {
    const nodeMap = new Map(TOPOLOGY_NODES.map((n) => [n.id, n]));

    for (const node of TOPOLOGY_NODES) {
      const nodeMesh = new TopologyNodeMesh(
        node,
        this.nodeGeometry,
        this.ringGeometry,
        (selected) => {
          this.selectNode(selected.id);
          this.onNodeSelected(selected);
        }
      );
      this.nodeMeshes.set(node.id, nodeMesh);
      this.add(nodeMesh);
    }

    for (const [fromId, toId] of EDGES) {
      const from = nodeMap.get(fromId);
      const to = nodeMap.get(toId);
      if (!from || !to) continue;

      const start = new THREE.Vector3(...from.position);
      const end = new THREE.Vector3(...to.position);
      const mid = start.clone().lerp(end, 0.5);
      mid.y += 0.04;
      mid.z += 0.03;

      const curve = new THREE.CatmullRomCurve3([start, mid, end]);
      this.curves.push(curve);

      const points = curve.getPoints(24);
      const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
      const line = new THREE.Line(lineGeo, this.lineMaterial);
      line.xb = {pointerEvents: 'none'};
      this.lineObjects.push(line);
      this.add(line);

      const packetMesh = new THREE.Mesh(
        this.packetGeometry,
        this.packetMaterial
      );
      packetMesh.xb = {pointerEvents: 'none'};
      this.add(packetMesh);
      this.packets.push({
        mesh: packetMesh,
        curve,
        progress: Math.random(),
        speed: 0.28 + Math.random() * 0.14,
      });
    }

    this.selectNode(TOPOLOGY_NODES[0].id);
  }

  selectNode(nodeId: string): void {
    for (const [id, mesh] of this.nodeMeshes.entries()) {
      mesh.setSelected(id === nodeId);
    }
  }

  triggerBurst(): void {
    this.burstMultiplier = 2.6;
    this.burstDecay = 2.5;
  }

  update(): void {
    const dt = xb.getDeltaTime();
    if (this.burstDecay > 0) {
      this.burstDecay = Math.max(0, this.burstDecay - dt);
      if (this.burstDecay === 0) {
        this.burstMultiplier = 1;
      }
    }

    for (const packet of this.packets) {
      packet.progress =
        (packet.progress + dt * packet.speed * this.burstMultiplier) % 1;
      packet.curve.getPointAt(packet.progress, packet.mesh.position);
    }
  }

  dispose(): void {
    this.nodeGeometry.dispose();
    this.ringGeometry.dispose();
    this.packetGeometry.dispose();
    this.lineMaterial.dispose();
    this.packetMaterial.dispose();
    for (const line of this.lineObjects) {
      line.geometry.dispose();
    }
  }
}

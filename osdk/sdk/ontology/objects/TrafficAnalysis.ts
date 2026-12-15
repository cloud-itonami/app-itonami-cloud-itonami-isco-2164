import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ZoningScenario } from './ZoningScenario.js';
import type { PublicConsultation } from './PublicConsultation.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace TrafficAnalysis {
  export type PropertyKeys =
    | 'analysisId'
    | 'analysisTimestamp'
    | 'congestionIndex'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'peakHourVolume'
    | 'safetyScore'
    | 'scenarioId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly consultations: PublicConsultation.ObjectSet;
    readonly scenario: $SingleLinkAccessor<ZoningScenario>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnalysisId'
     */
    readonly analysisId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'AnalysisTimestamp'
     */
    readonly analysisTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CongestionIndex'
     */
    readonly congestionIndex: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeakHourVolume'
     */
    readonly peakHourVolume: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SafetyScore'
     */
    readonly safetyScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScenarioId'
     */
    readonly scenarioId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<TrafficAnalysis, TrafficAnalysis.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrafficAnalysis.Props = keyof TrafficAnalysis.Props,
  > = $Osdk.Instance<TrafficAnalysis, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof TrafficAnalysis.Props = keyof TrafficAnalysis.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface TrafficAnalysis extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'TrafficAnalysis';
  primaryKeyApiName: 'analysisId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: TrafficAnalysis.ObjectSet;
    props: TrafficAnalysis.Props;
    linksType: TrafficAnalysis.Links;
    strictProps: TrafficAnalysis.StrictProps;
    requiredProps: 'analysisId';
    apiName: 'TrafficAnalysis';
    description: 'A robot-generated traffic flow analysis including congestion metrics, safety assessments, and capacity projections.';
    displayName: 'Traffic Analysis';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      consultations: $ObjectMetadata.Link<PublicConsultation, true>;
      scenario: $ObjectMetadata.Link<ZoningScenario, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'analysisId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnalysisId'
       */
      analysisId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AnalysisTimestamp'
       */
      analysisTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CongestionIndex'
       */
      congestionIndex: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeakHourVolume'
       */
      peakHourVolume: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SafetyScore'
       */
      safetyScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScenarioId'
       */
      scenarioId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.TrafficAnalysis';
    status: 'ACTIVE';
    titleProperty: 'analysisId';
    type: 'object';
    visibility: undefined;
  };
}

export const TrafficAnalysis = {
  type: 'object',
  apiName: 'TrafficAnalysis',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'analysisId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.TrafficAnalysis',
  },
} satisfies TrafficAnalysis & { internalDoNotUseMetadata: { rid: string } } as TrafficAnalysis;

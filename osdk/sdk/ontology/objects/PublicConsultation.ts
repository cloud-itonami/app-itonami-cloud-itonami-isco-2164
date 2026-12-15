import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { TrafficAnalysis } from './TrafficAnalysis.js';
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

export namespace PublicConsultation {
  export type PropertyKeys =
    | 'analysisId'
    | 'consultationDate'
    | 'consultationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedAttendance'
    | 'governanceStatus'
    | 'materialsPrepared'
    | 'updatedAt'
    | 'validationDigest'
    | 'venueName';

  export interface Links {
    readonly analysis: $SingleLinkAccessor<TrafficAnalysis>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AnalysisId'
     */
    readonly analysisId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsultationDate'
     */
    readonly consultationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConsultationId'
     */
    readonly consultationId: $PropType['string'];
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
     *   display name: 'ExpectedAttendance'
     */
    readonly expectedAttendance: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MaterialsPrepared'
     */
    readonly materialsPrepared: $PropType['boolean'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VenueName'
     */
    readonly venueName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PublicConsultation, PublicConsultation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicConsultation.Props = keyof PublicConsultation.Props,
  > = $Osdk.Instance<PublicConsultation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PublicConsultation.Props = keyof PublicConsultation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PublicConsultation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PublicConsultation';
  primaryKeyApiName: 'consultationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PublicConsultation.ObjectSet;
    props: PublicConsultation.Props;
    linksType: PublicConsultation.Links;
    strictProps: PublicConsultation.StrictProps;
    requiredProps: 'consultationId';
    apiName: 'PublicConsultation';
    description: 'A public consultation event or logistics record for gathering community input on planning proposals.';
    displayName: 'Public Consultation';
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
      analysis: $ObjectMetadata.Link<TrafficAnalysis, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'consultationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AnalysisId'
       */
      analysisId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsultationDate'
       */
      consultationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConsultationId'
       */
      consultationId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'ExpectedAttendance'
       */
      expectedAttendance: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MaterialsPrepared'
       */
      materialsPrepared: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VenueName'
       */
      venueName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PublicConsultation';
    status: 'ACTIVE';
    titleProperty: 'consultationId';
    type: 'object';
    visibility: undefined;
  };
}

export const PublicConsultation = {
  type: 'object',
  apiName: 'PublicConsultation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'consultationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PublicConsultation',
  },
} satisfies PublicConsultation & { internalDoNotUseMetadata: { rid: string } } as PublicConsultation;

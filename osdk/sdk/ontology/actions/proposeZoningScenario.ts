import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeZoningScenario {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    districtName: {
      displayName: 'DistrictName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    draftTimestamp: {
      displayName: 'DraftTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorApproved: {
      displayName: 'GovernorApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    landUseRatio: {
      displayName: 'LandUseRatio';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scenarioId: {
      displayName: 'ScenarioId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * The planning-support robot proposes a new zoning scenario draft for governor review.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly districtName: ActionParam.PrimitiveType<'string'>;

    readonly draftTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly landUseRatio: ActionParam.PrimitiveType<'double'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scenarioId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * The planning-support robot proposes a new zoning scenario draft for governor review.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeZoningScenario.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeZoningScenario.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * The planning-support robot proposes a new zoning scenario draft for governor review.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} districtName
 * @param {ActionParam.PrimitiveType<"timestamp">} draftTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [governorApproved]
 * @param {ActionParam.PrimitiveType<"double">} landUseRatio
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} scenarioId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeZoningScenario extends ActionDefinition<proposeZoningScenario.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeZoningScenario';
    description: 'The planning-support robot proposes a new zoning scenario draft for governor review.';
    displayName: 'Propose Zoning Scenario';
    modifiedEntities: {
      ZoningScenario: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeZoningScenario.ParamsDefinition;
    rid: 'ri.action.propose-zoning-scenario';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-zoning-scenario';

    signatures: proposeZoningScenario.Signatures;
  };
  apiName: 'proposeZoningScenario';
  type: 'action';
  unsanitizedApiName: 'propose-zoning-scenario';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeZoningScenario: proposeZoningScenario = {
  apiName: 'proposeZoningScenario',
  type: 'action',
  unsanitizedApiName: 'propose-zoning-scenario',
  osdkMetadata: $osdkMetadata,
};

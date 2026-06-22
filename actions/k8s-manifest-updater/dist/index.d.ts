import { BaseAction } from '@restack/action-core';
interface Config {
    appId: string;
    privateKey: string;
    installationId?: string;
    image: string;
    yamlPath?: string;
    nestedYamlPath?: string;
    containerName?: string;
    updates?: UpdateSpec[];
    manifestRepo: string;
    manifestPath: string;
    branch: string;
    createPr: boolean;
}
interface UpdateSpec {
    image: string;
    yamlPath?: string;
    nestedYamlPath?: string;
    containerName?: string;
    yaml_path?: string;
    nested_yaml_path?: string;
    container_name?: string;
}
export declare class K8sManifestUpdater extends BaseAction {
    private appClient;
    constructor(config: Config);
    run(): Promise<void>;
    private updateLegacy;
    private applyConfiguredUpdates;
    private normalizeUpdate;
    private directUpdate;
    private createPullRequest;
    private parsePath;
    private updateYamlPath;
    private traverseAndSet;
    private getCommitInfo;
    private getUpdateType;
    private getUpdateMessageParts;
}
export {};

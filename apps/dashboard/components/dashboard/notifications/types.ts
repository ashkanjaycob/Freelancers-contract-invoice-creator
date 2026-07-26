export type NotificationType =
  | "contract_new"
  | "contract_signed"
  | "contract_reminder"
  | "contract_cancelled";

export interface ContractNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  contractId: string;
  contractName: string;
  timestamp: string;
  read: boolean;
  signerName?: string;
  targetUrl: string;
}

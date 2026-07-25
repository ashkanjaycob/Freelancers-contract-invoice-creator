export type ContractStatus =
  | "Signed"
  | "Pending"
  | "Under Review"
  | "Draft"
  | "Expired";

export interface Contract {
  id: string;
  name: string;
  parties: string;
  amount: string;
  status: ContractStatus;
  date: string;
}

export interface StatItem {
  id: string;
  title: string;
  value: string;
  subtext: string;
  iconType: "file" | "clock" | "check" | "trending";
  badgeText?: string;
  variant?: "default" | "warning" | "success";
}

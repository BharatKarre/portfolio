
export interface Experience {
  id: string;
  companyName: string;
  jobTitle: string;
  employmentType: string;
  location: string;
  description: string;
  responsibilities: string[];
  startDate: string;
  endDate: string | null;
  isCurrentRole: boolean;
}

export interface NavItem {
  id: string;
  label: string;
  labelTa: string;
}

export interface CSRBox {
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  details: string[];
}

export interface ServiceBox {
  id: 'education' | 'health' | 'agriculture';
  title: string;
  titleTa: string;
  description: string;
  descriptionTa: string;
  iconName: string;
}

export interface OfficialCard {
  name: string;
  nameTa: string;
  role: string;
  roleTa: string;
  designation: string;
  designationTa: string;
  image?: string;
}

export interface JourneyStat {
  label: string;
  labelTa: string;
  value: string;
  subtext?: string;
  color: string;
}

export interface Contributor {
  name: string;
  logoType: 'spic' | 'vocport' | 'tcs' | 'hcl' | 'wipro' | 'ttps';
  color: string;
}

export interface TalukInfo {
  id: string;
  name: string;
  nameTa: string;
  description: string;
  descriptionTa: string;
  projectsCount: number;
  highlight: string;
}

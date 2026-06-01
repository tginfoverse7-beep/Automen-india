export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  benefits: string[];
  estimatedTime: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  carModel: string;
}

export interface Speaker {
  name: string;
  designation: string;
  avatar?: string;
}

export interface GuestLectureItem {
  id: string;
  title: string;
  duration: string;
  speaker: Speaker;
  image: string;
  imageWebp?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageObjectPosition?: string;
  hasBakedOverlay?: boolean;
  topics: string[];
}

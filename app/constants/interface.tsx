import { ReactNode } from "react";

export interface IWhyItem {
  title: ReactNode;
  text: string;
  icon: string;
}
export interface IPartnerItem {
  name: string;
  logo: string;
  alt?: string;
}
interface IPirceListItem {
  text: string;
}
export interface IPriceItem {
  id: string;
  title: string;
  text: string;
  price: number;
  list: IPirceListItem[];
}
export interface IAssistItem {
  title: string;
  subtitle: string;
  description: string;
  points: string[];
}
export interface IBenefitsItem {
  id: string;
  title: string;
  text: string;
}
export interface IBetterItem {
  id: string;
  image: string;
  title: string;
  text: string;
}
export interface IWhatItem {
  id: string;
  image: string;
  title: string;
  text: string;
}
export interface IInboxItem {
  id: string;
  title: string;
  list: string[];
}
export interface ITrustItem {
  id: string;
  icon: ReactNode;
  title: string;
  text: string;
}
export interface IProtectItem {
  id: string;
  icon: string;
  title: string;
}
export interface ICommitItem {
  id: string;
  title: string;
}
export interface IPracticesItem {
  id: string;
  title: string;
  text: string;
  icon: string;
}
export interface IFaqItem {
  id: string;
  question: string;
  answer: string;
}
export interface IDownloadItem {
  id: string;
  link: string;
  icon: ReactNode;
  title: string;
  text: string;
}

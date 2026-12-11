import content from "./content.json";

export type Project = {
  name: string;
  subtitle: string;
  status: string;
  categories: string[];
  image: string;
  alt: string;
  paragraphs: string[];
  points: string[];
  tech: string[];
  links: { label: string; href: string }[];
};

export const { jobs, skills, summary, services, posts } = content;
export const projects = content.projects as Project[];

export const me = {
  name: "Shriram Kumar",
  email: "shriramkumar010@gmail.com",
  phone: "+91 82947 55720",
  tel: "+918294755720",
  linkedin: "https://www.linkedin.com/in/shriram-kumar010/",
  github: "https://github.com/shriramkumar010-byte",
  location: "Chandigarh, India (open to relocation and remote)",
  resume: "/assets/resume/Shriram_Kumar_Resume.pdf",
  /** Access key from web3forms.com for the contact form. It is made to be public. */
  web3formsKey: "0c555603-d048-4d72-a9e2-a50795138284",
  site: "https://shriramkumar010-byte.github.io",
};

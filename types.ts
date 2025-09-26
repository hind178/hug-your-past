
export interface Option {
  id: string;
  label: string;
  promptValue: string;
}

export type HugStyle = Option;
export type Background = Option;

export interface ImageFile {
  data: string; // base64 data URL
  type: string; // mime type
  name: string;
}

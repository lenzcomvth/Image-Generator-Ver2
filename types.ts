export interface ImageFile {
  file: File;
  previewUrl: string;
}

export interface GeneratedImage {
  url: string;
  alt: string;
  prompt: string;
}

export interface Style {
  name: string;
  promptPrefix: string;
  thumbnail: string;
}

export interface SelectOption {
    name: string; // Tên hiển thị, ví dụ: "Bãi biển"
    value: string; // Giá trị dùng trong prompt, ví dụ: "on a sunny beach"
}

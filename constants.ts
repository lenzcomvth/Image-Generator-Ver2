import { Style, SelectOption } from './types';

export const ART_STYLES: Style[] = [
  {
    name: 'Mặc định',
    promptPrefix: '',
    thumbnail: 'https://picsum.photos/id/10/100/100',
  },
  {
    name: 'Chân thực',
    promptPrefix: 'realistic photo, high detail, 8k',
    thumbnail: 'https://picsum.photos/id/237/100/100',
  },
  {
    name: 'Anime',
    promptPrefix: 'anime style, vibrant colors, detailed',
    thumbnail: 'https://picsum.photos/id/106/100/100',
  },
  {
    name: 'Cyberpunk',
    promptPrefix: 'cyberpunk style, neon lights, futuristic city',
    thumbnail: 'https://picsum.photos/id/431/100/100',
  },
  {
    name: 'Cổ điển',
    promptPrefix: 'classic painting style, oil on canvas',
    thumbnail: 'https://picsum.photos/id/1041/100/100',
  },
];

export const CONTEXTS: SelectOption[] = [
    { name: 'Không đổi', value: '' },
    { name: 'Bãi biển nhiệt đới', value: 'on a tropical beach at sunset' },
    { name: 'Thành phố Cyberpunk', value: 'on a rainy street in a cyberpunk city with neon signs' },
    { name: 'Rừng rậm Amazon', value: 'deep within the Amazon rainforest' },
    { name: 'Trạm không gian', value: 'inside a futuristic space station overlooking Earth' },
    { name: 'Thế giới dưới nước', value: 'in a vibrant underwater coral reef city' },
    { name: 'Thư viện cổ', value: 'in a grand, old library with towering bookshelves' },
    { name: 'Lâu đài ma thuật', value: 'in a magical fantasy castle throne room' },
    { name: 'Ốc đảo sa mạc', value: 'in a vast desert oasis at dusk' },
    { name: 'Đỉnh núi tuyết', value: 'on a snowy mountain peak during a blizzard' },
];

export const OUTFITS: SelectOption[] = [
    { name: 'Không đổi', value: '' },
    { name: 'Casual hiện đại', value: 'wearing modern casual clothes (jeans and t-shirt)' },
    { name: 'Giáp trụ giả tưởng', value: 'wearing intricate, glowing fantasy armor' },
    { name: 'Đồ phi hành gia', value: 'wearing a sleek, white sci-fi astronaut suit' },
    { name: 'Trang phục dạ hội', value: 'wearing an elegant evening gown/tuxedo' },
    { name: 'Trang phục hoàng gia', value: 'dressed as royalty with a golden crown and velvet robes' },
    { name: 'Đồ Steampunk', value: 'wearing steampunk adventurer gear with goggles and brass details' },
    { name: 'Đồ hậu tận thế', value: 'wearing post-apocalyptic scavenger attire made of leather and scrap metal' },
    { name: 'Kimono Nhật Bản', value: 'wearing a traditional Japanese kimono with cherry blossom patterns' },
    { name: 'Áo choàng La Mã', value: 'wearing an ancient Roman toga and sandals' },
];

export const COMPOSITIONS: SelectOption[] = [
    { name: 'Không đổi', value: '' },
    { name: 'Cận cảnh (Mặt)', value: 'dramatic close-up shot of the face' },
    { name: 'Toàn thân', value: 'full body shot, showing head to toe' },
    { name: 'Góc nhìn từ dưới lên', value: 'shot from a low angle, looking up' },
    { name: 'Góc nhìn từ trên xuống', value: 'shot from a high angle, looking down' },
    { name: 'Phong cảnh rộng', value: 'epic wide landscape shot with the subject small in the frame' },
    { name: 'Hành động', value: 'dynamic action shot, mid-motion blur' },
    { name: 'Góc nghiêng', value: 'dutch angle shot, creating a sense of unease' },
];

export const LIGHTINGS: SelectOption[] = [
    { name: 'Không đổi', value: '' },
    { name: 'Ánh sáng studio', value: 'soft, professional studio lighting' },
    { name: 'Ánh sáng điện ảnh', value: 'dramatic, cinematic lighting with strong shadows' },
    { name: 'Giờ vàng', value: 'bathed in the warm light of the golden hour' },
    { name: 'Ánh trăng', value: 'illuminated by mystical moonlight' },
    { name: 'Đèn neon', value: 'lit by vibrant, colorful neon lights' },
    { name: 'Ánh sáng ma mị', value: 'eerie, magical glow' },
];
export interface LightningTechnique {
    id: number;
    title: string;
    image: string;
    prompt: string;
}

// Real lightning techniques data from data_lightning.md
export const lightningTechniques: LightningTechnique[] = [
    {
        id: 1,
        title: "Three-Point Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280145/1_prdlrk.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair, wearing a white ribbed tank top and paisley lounge pants, sitting on bedroom floor holding a bottle of Chanel perfume, professional three-point lighting setup, key light positioned at 45° from left creating main illumination on face and product, soft fill light from right side reducing shadows to 2:1 ratio, distinct back light positioned behind subject creating depth separation on hair, studio photography style within a bedroom environment, balanced exposure, even illumination, sharp focus on eyes and perfume bottle, shot on Canon EOS R5 with 50mm f/1.8 lens, 8k resolution, photorealistic, commercial quality"
    },
    {
        id: 2,
        title: "Rembrandt Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280145/2_syry5f.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, dramatic Rembrandt lighting setup, strong key light positioned at 45° angle from the left creating the signature triangle of light on the shadowed cheek, deep moody shadows on the opposite side of face, minimal fill light preserving the chiaroscuro effect, classic portrait style in a bedroom setting, artistic and sculptural illumination, sharp focus on eyes and product, shot on Sony A7R IV with 85mm f/1.4 lens, shallow depth of field, cinematic atmosphere, 8k resolution, photorealistic"
    },
    {
        id: 3,
        title: "Butterfly Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280145/3_vpyzaz.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair holding a bottle of Chanel Coco Mademoiselle, butterfly lighting setup, light source positioned directly above and in front of face creating signature butterfly-shaped shadow under nose, glamour photography style, even facial illumination with highlighted cheekbones, soft shadows under chin, feminine and elegant atmosphere, bedroom background with soft window glow, sharp focus on eyes and perfume, shot on Canon 5D Mark IV with 85mm f/1.8 lens, 8k resolution, photorealistic, beauty commercial quality"
    },
    {
        id: 4,
        title: "Split Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280145/4_r1vmid.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, dramatic split lighting setup, key light source positioned at 90° from the left dividing face into light and shadow halves, hard contrast, one side of face fully illuminated while opposite side is in deep shadow, moody atmosphere, bedroom background with dimmed ambient light, masculine and dramatic portrait style, sharp focus on the illuminated eye and perfume bottle, shot on Nikon Z7 II with 85mm f/1.8 lens, high contrast, 8k resolution, cinematic quality"
    },
    {
        id: 5,
        title: "Loop Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280146/5_q3apjh.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair holding a bottle of Chanel perfume, loop lighting setup, key light positioned at 35° angle from left and slightly elevated creating a small signature loop shadow under the nose, natural and flattering illumination, soft light quality, approachable portrait style, cozy bedroom background, even skin tone, sharp focus on eyes and product, shot on Canon 5D Mark IV with 50mm f/1.4 lens, 8k resolution, photorealistic, lifestyle photography"
    },
    {
        id: 6,
        title: "Chiaroscuro Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280145/6_uujupw.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, chiaroscuro lighting technique, extreme contrast between light and shadow, single hard light source from 45° left, deep dramatic shadows with selective highlighting on face and perfume bottle, Renaissance painting aesthetic, moody atmosphere, low-key lighting, dark bedroom background fading into black, film noir style, shot on Canon EOS R5 with 50mm f/1.2 lens, high contrast, 8k resolution, photorealistic"
    },
    {
        id: 7,
        title: "High-Key Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280147/7_uusgdb.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, high-key lighting setup, predominantly bright tones with minimal shadows, low contrast ratio, cheerful and optimistic atmosphere, even illumination from multiple soft sources, bright white airy bedroom background, soft wrap-around lighting, clean and fresh commercial beauty style, shot on Sony A7R IV with 50mm f/1.4 lens, slightly overexposed aesthetic, 8k resolution, photorealistic"
    },
    {
        id: 8,
        title: "Low-Key Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280147/8_yeigae.jpg",
        prompt: "Portrait of a young woman with dark wavy hair wearing a white tank top holding a bottle of Chanel perfume, low-key lighting setup, predominantly dark tones with selective illumination on face and product, high contrast ratio, deep rich shadows surrounding the subject, minimal fill light, mysterious and dramatic mood, film noir aesthetic, dark unlit bedroom background, cinematic atmosphere, sharp focus on eyes and glass bottle, shot on Sony A7S III with 85mm f/1.4 lens, underexposed for deep blacks, 8k resolution, photorealistic"
    },
    {
        id: 9,
        title: "Practical Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280147/9_omgawg.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, illuminated by visible practical light sources in the scene, large window on the left acting as the main motivated light source, warm practical bedside lamp visible in the background adding a golden glow, organic and realistic atmosphere, mixed color temperature (cool daylight vs warm tungsten), cozy bedroom environment with textured pillows, shot on Sony A7S III with 35mm f/1.4 lens, natural environmental lighting, cinematic quality, 8k resolution, photorealistic"
    },
    {
        id: 10,
        title: "Motivated Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280147/10_ccmpby.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, motivated lighting setup, illuminated by a large window on the left providing soft cool daylight as key light, warm practical bedside lamp visible in background creating a golden glow accent, organic and realistic atmosphere, mixed color temperature of cool daylight and warm tungsten, cozy bedroom environment, cinematic lifestyle photography, sharp focus on eyes and product, shot on Sony A7S III with 35mm f/1.4 lens, 8k resolution, photorealistic"
    },
    {
        id: 11,
        title: "Rim/Edge Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280148/11_eb2jvz.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, rim lighting setup, strong backlight positioned at 135° behind subject creating a bright glowing outline on hair and shoulders, defined edges separating subject from background, glass perfume bottle catching the edge light, soft fill light on face to maintain visibility, atmospheric and dimensional lighting, bedroom setting, cinematic depth, shot on Sony A7R IV with 85mm f/1.4 lens, 8k resolution, photorealistic"
    },
    {
        id: 12,
        title: "Hair Light",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280147/12_q5d02d.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair holding a bottle of Chanel perfume, professional hair light setup, accent light positioned behind and above subject highlighting the hair texture with a subtle shine, creating separation from the cream bedroom background, glamour lighting style, soft fill on face, dimensional portrait, sharp focus on eyes and product, shot on Sony A7R IV with 85mm f/1.4 lens, 8k resolution, photorealistic, commercial beauty look"
    },
    {
        id: 13,
        title: "Backlighting/Silhouette",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280148/11_eb2jvz.jpg",
        prompt: "Silhouette of a young woman with long wavy hair sitting on floor holding a bottle of Chanel perfume, dramatic silhouette lighting, strong bright backlight from window behind subject, dark figure against illuminated background, rim light defining the edges of hair and shoulders, minimal detail on subject face, graphic composition, atmospheric and moody, high contrast between subject and background, shot on Sony A7S III with 35mm f/1.4 lens, exposed for highlights, 8k resolution, cinematic"
    },
    {
        id: 14,
        title: "Contre-Jour",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280149/14_unn3s0.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair holding a bottle of Chanel perfume, contre-jour backlighting, strong natural light source from window behind subject creating glowing rim effect, ethereal atmosphere, soft halo around edges of hair and shoulders, natural sun flare entering the lens, atmospheric glow, dreamy quality, soft diffused illumination on face, bedroom setting, shot on Canon EOS R5 with 50mm f/1.2 lens, lens hood removed for creative flare, 8k resolution, cinematic"
    },
    {
        id: 15,
        title: "Natural/Window Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280148/15_dfzs4d.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair wearing a white ribbed tank top and paisley pants, sitting on bedroom floor holding a bottle of Chanel Coco Mademoiselle, soft natural window light coming from the left, large window acting as a giant softbox, diffused daylight through sheer curtains creating gentle wrapping illumination, soft natural shadows, authentic indoor lifestyle photography, cozy morning atmosphere, even skin tone, shot on Canon EOS R5 with 50mm f/1.4 lens, 8k resolution, photorealistic, natural color grading"
    },
    {
        id: 16,
        title: "Bounce Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280148/16_paedom.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair holding a bottle of Chanel perfume, bounce lighting setup, indirect light source reflected off a large white wall creating extremely soft diffused illumination, gentle wrap-around light quality, no harsh shadows, creamy flattering skin tones, airy bedroom atmosphere, bright and clean aesthetic, commercial beauty photography, sharp focus on eyes and product, shot on Canon EOS R5 with 85mm f/1.2 lens, 8k resolution, photorealistic, soft visual style"
    },
    {
        id: 17,
        title: "Cross Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280149/17_yjuewa.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, cross lighting setup with two lights from opposing directions, cool natural window light hitting from 45° left, warm artificial light hitting from 45° right, balanced illumination creating multiple shadow interplay, dynamic sculpting of facial features, complex tonal gradation on the perfume bottle glass, bedroom setting, cinematic contrast, sharp focus on eyes, shot on Sony A7R IV with 85mm f/1.8 lens, 8k resolution, photorealistic"
    },
    {
        id: 18,
        title: "Colored Gel Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280149/18_cffoll.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair holding a bottle of Chanel perfume, creative gel lighting setup with contrasting colors, deep blue gel light from the left creating cool moody shadows, vibrant magenta-red gel light from the right acting as a strong rim and accent, dynamic color separation, neon aesthetic, stylized commercial photography, cinematic color grading, bedroom background bathed in mixed colored light, sharp focus on eyes and glass bottle reflections, shot on Sony A7S III with 50mm f/1.4 lens, 8k resolution, photorealistic"
    },
    {
        id: 19,
        title: "Top/Under Lighting",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280152/19_gvyhva.jpg",
        prompt: "Portrait of a young woman with dark wavy hair holding a bottle of Chanel perfume, dramatic top lighting setup, light source positioned directly overhead creating downward casting shadows, deep shadows in eye sockets with illuminated cheekbones and nose, moody and mysterious atmosphere, sculptural lighting, high contrast, perfume bottle glass catching the top light, dark background, cinematic editorial style, sharp focus on lips and product, shot on Sony A7R IV with 50mm f/1.4 lens, 8k resolution, photorealistic"
    },
    {
        id: 20,
        title: "Ambient/Available Light",
        image: "https://res.cloudinary.com/dussj5qbn/image/upload/v1770280149/20_hia6qy.jpg",
        prompt: "Portrait of a young woman with long dark wavy hair wearing a white tank top and paisley pants, sitting on bedroom floor holding a bottle of Chanel perfume, ambient available lighting setup, illuminated solely by soft natural light from the room environment, large window source from the left providing gentle diffused daylight, authentic indoor atmosphere, no harsh artificial lights, soft natural shadows, cozy lifestyle photography, realistic texture and color, shot on Canon EOS R5 with 35mm f/1.4 lens, 8k resolution, photorealistic"
    }
];

import type { PortfolioWork } from '@/pages/portfolio/types';

export const enPortfolioWorks: PortfolioWork[] = [
  {
    id: 'hannam-walnut-table', category: 'dining', title: 'Hannam Walnut Dining', location: 'Hannam, Seoul', year: '2026',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1400&q=85'],
    story: ['A 2.8-metre walnut table designed for three generations gathering together. We refined the leg positions and angles so every person can meet the others without an interrupted view.', 'North American black walnut was book-matched into one continuous landscape. Softly rounded edges and a natural oil finish invite touch and deepen beautifully over time.'],
    info: { location: 'Hannam, Yongsan-gu, Seoul', year: '2026', wood: 'North American black walnut', finish: 'Three coats of natural oil', dimensions: 'W2800 × D980 × H740', scope: 'Dining table, bench, six chairs' }
  },
  {
    id: 'seongsu-oak-lounge', category: 'living', title: 'Seongsu Oak Lounge', location: 'Seongsu, Seoul', year: '2026',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1400&q=85'],
    story: ['A low, calm living room that keeps the river view and daylight uninterrupted. Storage follows the long horizontal line of the wall while the sofa frame appears to float just above the floor.', 'Pale white oak and linen create an unforced lounge where the changing seasons become the main decoration.'],
    info: { location: 'Seongsu, Seongdong-gu, Seoul', year: '2026', wood: 'North American white oak', finish: 'Pale natural oil', dimensions: 'W3600 × D450 × H420', scope: 'Media cabinet, sofa, side tables' }
  },
  {
    id: 'yangpyeong-quiet-bedroom', category: 'bedroom', title: 'Yangpyeong Quiet Bedroom', location: 'Yangpyeong, Gyeonggi', year: '2025',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1617325247661-675ab4b64ae2?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1617104678098-de229db51175?auto=format&fit=crop&w=1400&q=85'],
    story: ['The bed, side tables, and headboard become one continuous line, keeping this forest-facing room entirely devoted to rest.', 'Knots and tonal variation in domestic oak are left visible so the furniture feels connected to the landscape beyond the window.'],
    info: { location: 'Seojong, Yangpyeong, Gyeonggi', year: '2025', wood: 'Korean oak', finish: 'Matte hardwax oil', dimensions: 'W3200 × D2250 × H900', scope: 'Bed, integrated headboard, side tables' }
  },
  {
    id: 'pangyo-founder-office', category: 'office', title: 'Pangyo Founder’s Room', location: 'Pangyo, Gyeonggi', year: '2025',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1400&q=85'],
    story: ['Work and conversation meet at one generous table, designed for a founder whose day moves constantly between deep focus and collaboration.', 'Power and cables disappear inside the top, while documents remain within easy reach. Walnut and vegetable-tanned leather give the room quiet confidence.'],
    info: { location: 'Pangyo, Seongnam, Gyeonggi', year: '2025', wood: 'North American black walnut', finish: 'Natural oil and vegetable-tanned leather', dimensions: 'W2400 × D1100 × H730', scope: 'Director desk, storage, meeting chairs' }
  },
  {
    id: 'bukchon-tea-room', category: 'hospitality', title: 'Bukchon Borrowed Scenery', location: 'Bukchon, Seoul', year: '2025',
    image: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1578898887932-dce23a595ad4?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1545048702-79362596cdc9?auto=format&fit=crop&w=1400&q=85'],
    story: ['The experience begins with tea beneath the low eaves, facing the courtyard. Furniture slips between original columns without disturbing the old hanok.', 'The vivid grain of Korean zelkova is expressed through disciplined lines in slender tea tables and cabinetry.'],
    info: { location: 'Gahoe, Jongno-gu, Seoul', year: '2025', wood: 'Korean zelkova', finish: 'Five coats of natural lacquer', dimensions: 'Made to fit the space', scope: 'Eight tea tables, cabinets, service bar' }
  },
  {
    id: 'jeju-stay-bench', category: 'hospitality', title: 'Jeju Wind Stay', location: 'Aewol, Jeju', year: '2024',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=1400&q=85'],
    story: ['Furniture for a small stay overlooking stone walls and the sea, giving both travellers and their belongings an intuitive place to rest.', 'Stable white oak responds well to Jeju’s humidity, protected with an easy-care natural oil finish.'],
    info: { location: 'Aewol, Jeju City', year: '2024', wood: 'North American white oak', finish: 'Water-resistant natural oil', dimensions: 'Custom to each room', scope: 'Bench, desk, bed, minibar' }
  },
  {
    id: 'banpo-round-table', category: 'dining', title: 'Banpo Table in the Round', location: 'Banpo, Seoul', year: '2024',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1617098591651-dd95032bc8bb?auto=format&fit=crop&w=1400&q=85'],
    story: ['A generous round table for a family who wanted every conversation to feel close. Six people sit comfortably with equal space between them.', 'The sculptural pedestal leaves every seat unimpeded, while cherry timber slowly ripens into a deeper red in the sunlight.'],
    info: { location: 'Banpo, Seocho-gu, Seoul', year: '2024', wood: 'North American cherry', finish: 'Four coats of natural oil', dimensions: 'Ø1550 × H740', scope: 'Round table and six dining chairs' }
  },
  {
    id: 'haeundae-library-wall', category: 'living', title: 'Haeundae Library Wall', location: 'Haeundae, Busan', year: '2024',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1600585152915-d208bec867a1?auto=format&fit=crop&w=1400&q=85'],
    story: ['A seven-metre library wall gives books and collected objects room to breathe together in the living space.', 'Open and closed storage are carefully balanced, extending into a low window bench that turns the sea-facing corner into a family library.'],
    info: { location: 'Jung-dong, Haeundae, Busan', year: '2024', wood: 'European ash', finish: 'Water-based stain', dimensions: 'W7200 × D380 × H2450', scope: 'Wall library, reading bench, ladder' }
  },
  {
    id: 'gwanghwamun-boardroom', category: 'office', title: 'Gwanghwamun Boardroom', location: 'Gwanghwamun, Seoul', year: '2023',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85',
    gallery: ['https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=1400&q=85', 'https://images.unsplash.com/photo-1517502884422-41eaead166d4?auto=format&fit=crop&w=1400&q=85'],
    story: ['A long table anchors a boardroom where sixteen people meet. Height and sightlines were tuned to keep screens, cameras, and every participant clearly visible.', 'Straight-grained walnut provides quiet presence, while all communication equipment is organised inside a central channel.'],
    info: { location: 'Gwanghwamun, Jongno-gu, Seoul', year: '2023', wood: 'North American black walnut', finish: 'Low-sheen natural oil', dimensions: 'W5200 × D1600 × H730', scope: 'Conference table, console, media wall' }
  }
];

export interface TreeSpecies {
  id: string;
  nameEn: string;
  nameKn: string;
  scientificName: string;
  descriptionEn: string;
  descriptionKn: string;
  oxygenFactor: number;
  imageUrl: string;
}

export const SPECIES_LIST: TreeSpecies[] = [
  {
    id: 'neem',
    nameEn: 'Neem',
    nameKn: 'ಬೇವು',
    scientificName: 'Azadirachta indica',
    descriptionEn: 'Known for its medicinal properties and high oxygen production.',
    descriptionKn: 'ಇದರ ಔಷಧೀಯ ಗುಣಗಳು ಮತ್ತು ಹೆಚ್ಚಿನ ಆಮ್ಲಜನಕ ಉತ್ಪಾದನೆಗೆ ಹೆಸರುವಾಸಿಯಾಗಿದೆ.',
    oxygenFactor: 1.2,
    imageUrl: 'https://images.unsplash.com/photo-1627918451000-804f56f17ed9?q=80&w=400&h=400&fit=crop'
  },
  {
    id: 'honge',
    nameEn: 'Indian Beech (Honge)',
    nameKn: 'ಹೊಂಗೆ',
    scientificName: 'Millettia pinnata',
    descriptionEn: 'Hardy native tree often used for biofuels and restoration.',
    descriptionKn: 'ಗಟ್ಟಿಮುಟ್ಟಾದ ಸ್ಥಳೀಯ ಮರ, ಇದನ್ನು ಜೈವಿಕ ಇಂಧನ ಮತ್ತು ಅರಣ್ಯ ಪುನಶ್ಚೇತನಕ್ಕೆ ಬಳಸಲಾಗುತ್ತದೆ.',
    oxygenFactor: 0.8,
    imageUrl: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?q=80&w=400&h=400&fit=crop'
  },
  {
    id: 'peepal',
    nameEn: 'Sacred Fig (Peepal)',
    nameKn: 'ಅರಳಿ ಮರ',
    scientificName: 'Ficus religiosa',
    descriptionEn: 'Sacred tree known for releasing oxygen even at night.',
    descriptionKn: 'ರಾತ್ರಿಯಲ್ಲೂ ಆಮ್ಲಜನಕವನ್ನು ಬಿಡುಗಡೆ ಮಾಡಲು ಹೆಸರುವಾಸಿಯಾದ ಪವಿತ್ರ ಮರ.',
    oxygenFactor: 1.5,
    imageUrl: 'https://images.unsplash.com/photo-1596715609385-06a928499971?q=80&w=400&h=400&fit=crop'
  }
];

export const APP_NAME = "Hasiru-Usiru Mapper";
export const MOCK_OXYGEN_FORMULA = "(Girth × Species Factor) / 100";

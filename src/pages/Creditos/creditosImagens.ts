// Cópia dos créditos registrados no sauf-scraper (dados/ies/*.toml e dados/areas.toml).
// Trocou uma imagem lá, atualize aqui.
type CreditoImagem = {
  imagem: string
  autor: string
  licenca: string
  licencaUrl?: string
  fonteUrl: string
}

export const CREDITOS_IMAGENS: CreditoImagem[] = [
  {
    imagem: 'Logo da UEL',
    autor: 'UEL',
    licenca: 'Domínio público',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Uel.png',
  },
  {
    imagem: 'Capa da UEL',
    autor: 'Luís Guilherme Fernandes Pereira',
    licenca: 'CC BY 2.0',
    licencaUrl: 'https://creativecommons.org/licenses/by/2.0',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Londrina_-_UEL.jpg',
  },
  {
    imagem: 'Logo da UEM',
    autor: 'Leonardossrocha',
    licenca: 'CC BY-SA 4.0',
    licencaUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Logo_UEM_-_Universidade_Estadual_de_Maring%C3%A1.svg',
  },
  {
    imagem: 'Capa da UEM',
    autor: 'Sobreira 10',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Bloco_D67.webp',
  },
  {
    imagem: 'Logo da UFSC',
    autor: 'Universidade Federal de Santa Catarina',
    licenca: 'Domínio público',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Brasao_UFSC_vertical_extenso.svg',
  },
  {
    imagem: 'Capa da UFSC',
    autor: 'Airtonjordani',
    licenca: 'CC BY-SA 4.0',
    licencaUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Pr%C3%A9dio_da_Reitoria_-_Universidade_Federal_de_Santa_Catarina_(UFSC).JPG',
  },
  {
    imagem: 'Logo da UFSM',
    autor: 'Universidade Federal de Santa Maria',
    licenca: 'Domínio público',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Brasao_UFSM_Color_300dpi.jpg',
  },
  {
    imagem: 'Capa da UFSM',
    autor: 'Imagens SM',
    licenca: 'CC BY-SA 3.0',
    licencaUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Entrada_da_UFSM.jpg',
  },
  {
    imagem: 'Logo da UTFPR',
    autor: 'Universidade Tecnológica Federal do Paraná',
    licenca: 'CC BY 4.0',
    licencaUrl: 'https://creativecommons.org/licenses/by/4.0',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:UTFPR_logo.svg',
  },
  {
    imagem: 'Capa da UTFPR',
    autor: 'UTFPR em Imagens',
    licenca: 'CC BY 2.0',
    licencaUrl: 'https://creativecommons.org/licenses/by/2.0',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:C%C3%A2mpus_Curitiba.jpg',
  },
  {
    imagem: 'Área Programas básicos',
    autor: 'Markus Birner',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Lecture_Room_Stairs_(Unsplash).jpg',
  },
  {
    imagem: 'Área Educação',
    autor: 'Alexis Brown',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Students_learning_together_(Unsplash).jpg',
  },
  {
    imagem: 'Área Artes e humanidades',
    autor: 'Clem Onojeghuo',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Old_books_on_bookshelf._(Unsplash).jpg',
  },
  {
    imagem: 'Área Ciências sociais, comunicação e informação',
    autor: 'Kai Oberhäuser',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Microphone_(Unsplash).jpg',
  },
  {
    imagem: 'Área Negócios, administração e direito',
    autor: 'Crew crew',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Working_in_open_office_space_(Unsplash).jpg',
  },
  {
    imagem: 'Área Ciências naturais, matemática e estatística',
    autor: 'chuttersnap chuttersnap',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Plants_in_beakers_(Unsplash).jpg',
  },
  {
    imagem: 'Área Computação e Tecnologias da Informação e Comunicação (TIC)',
    autor: 'Markus Spiske',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Code_on_computer_monitor_(Unsplash).jpg',
  },
  {
    imagem: 'Área Engenharia, produção e construção',
    autor: 'chuttersnap chuttersnap',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:View_Above_Construction_Site_(Unsplash).jpg',
  },
  {
    imagem: 'Área Agricultura, silvicultura, pesca e veterinária',
    autor: 'Arkadiusz Zet',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Farm_Field_(Unsplash).jpg',
  },
  {
    imagem: 'Área Saúde e bem-estar',
    autor: 'Tama998',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Stethoscope_No.120.JPG',
  },
  {
    imagem: 'Área Serviços',
    autor: 'Toa Heftiba',
    licenca: 'CC0',
    licencaUrl: 'https://creativecommons.org/publicdomain/zero/1.0/deed.en',
    fonteUrl: 'https://commons.wikimedia.org/wiki/File:Michael_(Unsplash).jpg',
  },
]

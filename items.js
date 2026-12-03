// Les rayons du catalogue, dans l'ordre d'affichage.
window.RAYONS = [
  { id: "mode", title: "Rayon mode", color: "--rose" },
  { id: "bijoux", title: "Rayon bijoux", color: "--lavande" },
  { id: "beaute", title: "Rayon beauté", color: "--peche" },
  { id: "gadgets", title: "Rayon gadgets", color: "--menthe" },
];

// La liste. Pour ajouter une idée, copie un bloc et change l'id (il doit rester unique).
// icon : bottes, batterie, brosse, mug, parfum, creoles, sac, smiski, earcuff, pantalon
window.ITEMS = [
  {
    id: "bottes",
    image: "https://img01.ztat.net/article/spp-media-p1/a60d21598bbb416bb7a90b039ac5467f/ec99e864b8634522a93a226dd3e533ab.jpg?imwidth=800&filter=packshot", rayon: "mode", icon: "bottes",
    name: "Bottes Super Mode",
    shop: "Zalando", price: "65,90 €",
    joke: "Oui, je suis grande, et alors ? J'ai quand même le droit de porter des talons.",
    url: "https://www.zalando.fr/super-mode-bottes-de-cowboy-motard-noir-sjz11n0bg-q11.html",
  },
  {
    id: "sac",
    image: "https://www.parfois.com/dw/image/v2/BBKR_PRD/on/demandware.static/-/Sites-parfois-master-catalog/default/dwe7dea5a6/images/hi-res/262/56/255459_BK_1yf.jpg?sw=800", rayon: "mode", icon: "sac",
    name: "Sac bandoulière zigzag noir",
    shop: "Parfois", price: "22,99 €",
    joke: "Un sac noir va avec tout. Même avec mes autres sacs noirs.",
    url: "https://www.parfois.com/fr/fr/sacs/sacs-a-bandouli%C3%A8re/sac-bandouli%C3%A8re-rembourr%C3%A9-avec-un-motif-zigzag/255459.html?dwvar_255459_color=_BK",
  },
  {
    id: "bon-pantalon", rayon: "mode", icon: "pantalon",
    name: "Un bon pour un pantalon de tailleur",
    shop: "", price: "~30 €",
    joke: "Pour faire vraie business woman à La Défense.",
    note: "Je choisirai le modèle moi-même.",
    url: "",
  },
  {
    id: "creoles",
    image: "https://www.histoiredor.com/dw/image/v2/BCQS_PRD/on/demandware.static/-/Sites-THOM_CATALOG/default/dw3fc0d908/images/50180003576-master_HO.jpg?sw=800&sh=800", rayon: "bijoux", icon: "creoles",
    name: "Créoles argent Marjorie",
    shop: "Histoire d'Or", price: "95 €",
    joke: "Je sais, j'ai dit que je ne portais que mes créoles. Mais ce sont des créoles, et elles sont trop belles.",
    url: "https://www.histoiredor.com/fr_FR/p/creoles-argent-blanc-marjorie/50180003576R00.html",
  },
  {
    id: "earcuff",
    image: "https://pohesia.com/cdn/shop/files/SILVER-EARCUFF-AMED-Pohesia-Bijoux-Argent-925-dores-Or-24K-boucles-piercings-colliers-earcuffs.jpg?v=1755458289&width=800", rayon: "bijoux", icon: "earcuff",
    name: "Earcuff Amed",
    shop: "Pohésia", price: "24 €",
    joke: "J'ai envie d'un nouveau trou, mais j'ai trop peur de me faire percer. Alors en attendant, ce sera celui-là. En ARGENTÉ.",
    note: "ARGENTÉ. Je répète : ARGENTÉ. Pas doré, pas « presque argenté ». Le lien ouvre la version dorée, il faut changer la couleur. Si tu prends le doré, je le saurai.",
    url: "https://pohesia.com/products/earcuff-asymetrique-sans-trou-amed-dore",
  },
  {
    id: "brosse",
    image: "https://image.darty.com/darty?type=image&source=/market/2025/10/29/9431101_3723_1.jpg&height=600", rayon: "beaute", icon: "brosse",
    name: "Brosse soufflante Revlon One-Step",
    shop: "Amazon", price: "~35 €",
    joke: "Pour avoir un brushing de star.",
    url: "https://www.amazon.fr/dp/B0D98PWHXN",
  },
  {
    id: "rare-beauty",
    image: "https://media.sephora.eu/content/dam/gdam/europe/digital/pim/published/R/RARE_BEAUTY/773569/372718-media_swatch.jpg?scaleWidth=750&scaleHeight=750&scaleMode=fit", rayon: "beaute", icon: "parfum",
    name: "Coffret Rare Beauty, 2 minis du même parfum",
    shop: "Sephora", price: "~37 €",
    joke: "Pour que tout le monde se retourne dans la rue en se disant que je sens trop bon.",
    url: "https://www.sephora.fr/p/mini-rare-eau-de-parfum-set---mini-coffret-eau-de-parfum-P10062621.html",
  },
  {
    id: "batterie",
    image: "https://i05.appmifile.com/908_item_fr/06/11/2025/0c8fa038dc00eeb1161a79f353843cd5.png", rayon: "gadgets", icon: "batterie",
    name: "Batterie Xiaomi Super Slim magnétique 5000, noire",
    shop: "Xiaomi", price: "34,99 €",
    joke: "J'en ai déjà une, mais elle ne rentre pas dans mes sacs à main.",
    url: "https://www.mi.com/fr/product/xiaomi-super-slim-magnetic-power-bank-5000/",
  },
  {
    id: "mug",
    image: "https://image.darty.com/darty?type=image&source=/market/2025/07/16/28512287_3723_1.jpg&height=600", rayon: "gadgets", icon: "mug",
    name: "Gourde Stanley Aerolight Transit rose",
    shop: "Darty", price: "34,99 €",
    joke: "Je sais, j'en ai déjà une. Mais la mienne est trop lourde, c'est pour préserver mon dos.",
    url: "https://www.darty.com/nav/achat/sports_loisirs/randonnee_trail/gourde/stanley_transit_mug_0_35l_ro.html",
  },
  {
    id: "smiski",
    image: "https://smiski.fr/cdn/shop/files/Sans_titre_1024_x_1024_px_1.png?v=1729504721&width=800", rayon: "gadgets", icon: "smiski",
    name: "Smiski Hippers",
    shop: "Smiski", price: "~14 €",
    joke: "Il en faut toujours un de plus. C'est la règle.",
    url: "https://smiski.fr/products/smiski-hippers",
  },
];

const posts = [
  { id: 1, title: "Honda CBR 600RR – první dojmy", bike: "Honda CBR 600RR", content: "Sportovní 600 s parádním zvukem. Do zatáček super, na dálnici trochu rozbité zápěstí." },
  { id: 2, title: "Yamaha MT-07 jako první motorka", bike: "Yamaha MT-07", content: "Lehká, levná a hrozně zábavná. Pro začátečníka s A2 asi nejlepší volba." },
  { id: 3, title: "Jak připravit motorku na zimu", bike: "Obecně", content: "Natankovat plnou, odpojit baterii, dofouknout gumy a dát ji pod plachtu." },
];

export function getPosts() {
  return posts;
}

export function getPost(id) {
  return posts.find((p) => p.id === Number(id));
}
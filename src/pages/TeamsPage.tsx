type Member = {
  name: string;
  role: string;
  image: string;
  bio: string;
};

const members: Member[] = [
  {
    name: "Rifki Darmawan",
    role: "Showroom Manager",
    image: "/teams/member1.jpg",
    bio: "Memimpin operasional showroom, memastikan standar layanan premium, serta mengoordinasikan tim untuk pengalaman pelanggan yang konsisten dan berkelas.",
  },
  {
    name: "Amanda Eka Lupita",
    role: "Product Specialist",
    image: "/teams/member2.jpg",
    bio: "Memberikan konsultasi mendalam terkait spesifikasi, fitur, dan opsi konfigurasi, serta memandu pelanggan saat test drive dengan penjelasan yang jelas dan terpercaya.",
  },
  {
    name: "Fajar Ariya Putra",
    role: "Aftersales Consultant",
    image: "/teams/member3.jpg",
    bio: "Mendampingi pelanggan dalam perencanaan servis berkala, perawatan kendaraan, dan rekomendasi genuine parts untuk menjaga performa dan nilai kendaraan jangka panjang.",
  },
  {
    name: "Muhammad Fadhel",
    role: "Finance & Trade-In",
    image: "/teams/member4.jpg",
    bio: "Mengelola kebutuhan pelanggan dari awal hingga serah terima, memberikan rekomendasi model yang tepat, dan memastikan proses pembelian berjalan cepat, aman, dan nyaman.",
  },
  {
    name: "Fahmy Yolanda Putra",
    role: "Sales Advisor",
    image: "/teams/member5.jpg",
    bio: "Mengelola kebutuhan pelanggan dari awal hingga serah terima, memberikan rekomendasi model yang tepat, dan memastikan proses pembelian berjalan cepat, aman, dan nyaman.",
  },
];

function TeamsPage() {
  return (
    <div className="space-y-8 text-white">
      <div>
        <h1 className="text-3xl font-extrabold">Teams</h1>
        <p className="mt-2 text-white/70">Meet our showroom team.</p>
      </div>

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {members.map((member) => (
          <div key={member.name} className="rounded-3xl border border-white/10 bg-[#0b1220] p-5">
            <div className="flex items-center gap-4">
              <img src={member.image} alt={member.name} className="h-14 w-14 rounded-2xl object-cover" />
              <div>
                <div className="font-extrabold">{member.name}</div>
                <div className="text-sm text-white/70">{member.role}</div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-7 text-white/80">{member.bio}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default TeamsPage;
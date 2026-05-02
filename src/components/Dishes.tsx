import Image from "next/image";

export default function Dishes() {
  const dishes = [
    { name: "Biryani", img: "/food1.jpg" },
    { name: "Burger", img: "/food2.jpg" },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6 p-6">
      {dishes.map((dish, index) => (
        <div
          key={index}
          className="bg-white rounded-xl shadow hover:shadow-lg transition"
        >
          <Image
            src={dish.img}
            alt={dish.name}
            width={500}
            height={300}
            className="rounded-t-xl object-cover"
          />

          <div className="p-4">
            <h2 className="text-xl font-semibold">{dish.name}</h2>
          </div>
        </div>
      ))}
    </div>
  );
}
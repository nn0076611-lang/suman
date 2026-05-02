import Dishes from "@/components/Dishes";

export default function Home() {
  return (
    <div>
      <section className="text-center p-10">
        <h1 className="text-4xl font-bold text-orange-600">
          FoodFusionX 🍽️
        </h1>
        <p className="text-gray-600 mt-2">
          Explore delicious dishes from around the world.
        </p>
      </section>

      <Dishes />
    </div>
  );
}
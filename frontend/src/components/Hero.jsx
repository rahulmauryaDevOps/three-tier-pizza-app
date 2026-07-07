function Hero() {
  return (

    <section className="bg-red-600 text-white">

      <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-24">

        <div>

          <h1 className="text-6xl font-bold mb-6">

            Hot & Fresh Pizza

          </h1>

          <p className="text-2xl mb-8">

            Flat 50% OFF On Your First Order

          </p>

          <button className="bg-blue-700 px-8 py-4 rounded-lg font-bold hover:bg-blue-800">

            Order Now

          </button>

        </div>

        <img

          src="https://images.unsplash.com/photo-1513104890138-7c749659a591"

          className="w-[500px] rounded-3xl shadow-2xl"

        />

      </div>

    </section>

  );
}

export default Hero;
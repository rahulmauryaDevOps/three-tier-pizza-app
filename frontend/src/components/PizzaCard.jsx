function PizzaCard({ pizza }) {
    return (
        <div className="bg-white rounded-xl shadow-lg p-4 hover:scale-105 duration-300">

            <img
                src={pizza.image}
                alt={pizza.name}
                className="w-full h-56 object-cover rounded-lg"
            />

            <h2 className="text-2xl font-bold mt-4">
                {pizza.name}
            </h2>

            <p className="text-gray-600">
                {pizza.description}
            </p>

            <div className="flex justify-between items-center mt-5">

                <span className="text-red-600 text-2xl font-bold">

                    ₹{pizza.price}

                </span>

                <button className="bg-blue-700 text-white px-5 py-2 rounded-lg">

                    Add To Cart

                </button>

            </div>

        </div>
    );
}

export default PizzaCard;
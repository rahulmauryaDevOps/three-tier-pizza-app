import { useEffect, useState } from "react";
import API from "../services/api";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import PizzaCard from "../components/PizzaCard";

function Home() {

  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {

    fetchMenu();

  }, []);

  const fetchMenu = async () => {

    try {

      const res = await API.get("/menu");

      setPizzas(res.data);

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <>

      <Navbar />

      <Hero />

      <section className="max-w-7xl mx-auto py-16">

        <h1 className="text-4xl font-bold mb-10 text-center">

          Popular Pizzas

        </h1>

        <div className="grid md:grid-cols-3 gap-8">

          {

            pizzas.map((pizza) => (

              <PizzaCard

                key={pizza._id}

                pizza={pizza}

              />

            ))

          }

        </div>

      </section>

    </>

  );

}

export default Home;
import Card from "./components/card"

const App = () => {

  const plantData = [
    {
      title: "Harvest Vase",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit veritatis aspernatur ex? Sit ducimus, ad amet repellendus delectus quidem qui.",
      price: 78,
      imageUrl: "https://images.unsplash.com/photo-1687106358396-20daadef9e36?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    },
    {
      title: "Green Plant",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit veritatis aspernatur ex? Sit ducimus, ad amet repellendus delectus quidem qui.",
      price: 45,
      imageUrl: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    },
    {
      title: "Succulent Plant",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit veritatis aspernatur ex? Sit ducimus, ad amet repellendus delectus quidem qui.",
      price: 30,
      imageUrl: "https://images.unsplash.com/photo-1459156212016-c812468e2115?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    },
    {
      title: "Flower Pot",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit veritatis aspernatur ex? Sit ducimus, ad amet repellendus delectus quidem qui.",
      price: 60,
      imageUrl: "https://images.unsplash.com/photo-1492724441997-5dc865305da7?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    },
    {
      title: "Cactus Plant",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit veritatis aspernatur ex? Sit ducimus, ad amet repellendus delectus quidem qui.",
      price: 25,
      imageUrl: "https://images.unsplash.com/photo-1509423350716-97f2360af2e4?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    },
    {
      title: "Orchid Plant",
      description: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Suscipit veritatis aspernatur ex? Sit ducimus, ad amet repellendus delectus quidem qui.",
      price: 90,
      imageUrl: "https://images.unsplash.com/photo-1463320726281-696a485928c7?fm=jpg&q=60&w=3000&auto=format&fit=crop"
    }
  ]

  return (
    <div className="w-full min-h-screen bg-amber-50 p-6
      grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

      {
        plantData.map((plant, index) => (
          <Card key={index} plant={plant} />
        ))
      }

    </div>
  )
}

export default App

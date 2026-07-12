function GreetingCard({ name, profession }) {

  const hour = new Date().getHours();

  let greeting = "";

  if (hour >= 5 && hour < 12) {
    greeting = "🌅 Good Morning";
  } else if (hour >= 12 && hour < 17) {
    greeting = "☀ Good Afternoon";
  } else if (hour >= 17 && hour < 21) {
    greeting = "🌆 Good Evening";
  } else {
    greeting = "🌙 Good Night";
  }

  return (
    <div className="greeting-card">

      <h2>
        {greeting}, {name}! 👋
      </h2>

      <p>
        Welcome to the amazing world of React.
      </p>

      <h3>
         {profession}
      </h3>

      <h4>
         Keep Learning & Keep Building Amazing Projects!
      </h4>

    </div>
  );
}

export default GreetingCard;
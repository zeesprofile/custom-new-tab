function getGreeting(hour) {
  if (hour < 5) return 'Good night';
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export default function Greeting() {
  const greeting = getGreeting(new Date().getHours());

  return (
    <h1 className="greeting">
      {greeting}, you!
    </h1>
  );
}

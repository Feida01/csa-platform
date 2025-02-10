import { Button } from "@/components/ui/button.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert.tsx";

const EventsPage = () => {
  return (
    <div className="flex flex-col gap-20">
      <h1 className="mt-20 text-5xl font-bold">Events</h1>

      <div className="flex gap-4 lg:flex-row flex-col">
        <div className="w-full lg:w-2xl">
          <img
            className="h-full w-full object-cover rounded-lg shadow"
            src="/event.png"
          />
        </div>
        <div className="flex flex-col grow gap-4 p-4">
          <div className="flex gap-2 flex-wrap">
            <Badge className="bg-[#d73937]">Paid</Badge>
            <Badge className="bg-[#d73937]">18+</Badge>
          </div>
          <h1 className="text-5xl font-bold text-[#d73937]">
            Snatch your Match!
          </h1>
          <p>
            Ready to meet your match? Join us on February 19th for an
            unforgettable evening of fun, creativity, and connection! 🎨🍹💕
          </p>
          <Alert>
            <AlertTitle>📆 Date</AlertTitle>
            <AlertDescription className="mb-2">
              19th of February
            </AlertDescription>
            <AlertTitle>⏰ Time</AlertTitle>
            <AlertDescription className="mb-2">
              Activities and dinner: 17:30 – 21:30
              <br />
              Borrel: 21:30-23:00
            </AlertDescription>
            <AlertTitle>📍 Location</AlertTitle>
            <AlertDescription className="mb-2">
              Restaurant Okay
            </AlertDescription>
            <AlertTitle>💵 Price (incl. borrel entry)</AlertTitle>
            <AlertDescription className="mb-2">
              General Member: € 6,- <br />
              Non-General Member: € 10,-
            </AlertDescription>
            <AlertTitle>💵 Price (only borrel entry)</AlertTitle>
            <AlertDescription className="mb-2">
              General Member: € 2,- <br />
              Non-General Member: € 5,-
            </AlertDescription>
            <AlertDescription className="mb-2">
              *Pricing only includes entry, you will have to pay for the dinner
              and drinks yourself.
            </AlertDescription>
          </Alert>
          <Button className="bg-[#d73937]">Buy tickets</Button>
        </div>
      </div>
    </div>
  );
};

export default EventsPage;

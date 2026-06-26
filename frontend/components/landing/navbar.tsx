import Link from "next/link";
import { Button } from "@/components/ui/button";


export default function Navbar() {

  return (

    <header
      className="
      fixed
      top-0
      z-50
      w-full
      border-b
      bg-white/80
      backdrop-blur-md
      "
    >

      <div
        className="
        mx-auto
        flex
        h-20
        max-w-7xl
        items-center
        justify-between
        px-6
        "
      >


        {/* Logo */}

        <Link
          href="/"
          className="
          flex
          items-center
          gap-2
          text-xl
          font-bold
          "
        >

          <div
            className="
            flex
            h-9
            w-9
            items-center
            justify-center
            rounded-xl
            bg-black
            text-white
            "
          >

            A

          </div>


          Agency OS

        </Link>



        {/* Navigation */}

        <nav
          className="
          hidden
          md:flex
          items-center
          gap-8
          text-sm
          text-gray-600
          "
        >

          <Link href="#features">
            Features
          </Link>


          <Link href="#pricing">
            Pricing
          </Link>


          <Link href="#demo">
            Demo
          </Link>


          <Link href="#resources">
            Resources
          </Link>


        </nav>



        {/* Actions */}

        <div
          className="
          flex
          items-center
          gap-3
          "
        >

          <Button
            variant="ghost"
          >

            Login

          </Button>



          <Button>

            Get Started

          </Button>


        </div>


      </div>


    </header>

  );
}
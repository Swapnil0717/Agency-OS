export default function Trusted() {

    const companies = [
      "Pixel Studio",
      "Nova Agency",
      "Creative Labs",
      "Digital Works",
      "Launch Labs",
    ];
  
  
    return (
  
      <section
        className="
        border-y
        py-16
        "
      >
  
        <div
          className="
          mx-auto
          max-w-7xl
          px-6
          text-center
          "
        >
  
  
          <p
            className="
            text-sm
            text-gray-500
            "
          >
  
            Trusted by modern agencies worldwide
  
          </p>
  
  
  
          <div
            className="
            mt-10
            grid
            grid-cols-2
            md:grid-cols-5
            gap-8
            "
          >
  
            {
              companies.map((company)=>(
  
                <div
                  key={company}
                  className="
                  text-lg
                  font-semibold
                  text-gray-400
                  "
                >
  
                  {company}
  
                </div>
  
              ))
            }
  
  
          </div>
  
  
        </div>
  
  
      </section>
  
    );
  
  }
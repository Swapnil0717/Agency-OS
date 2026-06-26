export default function DashboardPreview() {

    return (
  
      <section
        id="demo"
        className="
        py-24
        "
      >
  
        <div
          className="
          mx-auto
          max-w-7xl
          px-6
          "
        >
  
  
          <div
            className="
            text-center
            max-w-3xl
            mx-auto
            "
          >
  
            <h2
              className="
              text-4xl
              font-bold
              tracking-tight
              "
            >
  
              One dashboard to run your entire agency
  
            </h2>
  
  
            <p
              className="
              mt-4
              text-gray-600
              "
            >
  
              Manage clients, projects, team members, invoices and
              files from a single powerful workspace.
  
            </p>
  
  
          </div>
  
  
  
          {/* Dashboard Mockup */}
  
          <div
            className="
            mt-14
            rounded-3xl
            border
            bg-white
            shadow-2xl
            overflow-hidden
            "
          >
  
  
            {/* Header */}
  
            <div
              className="
              h-14
              border-b
              flex
              items-center
              px-6
              gap-2
              "
            >
  
              <span className="
              h-3
              w-3
              rounded-full
              bg-red-400
              " />
  
              <span className="
              h-3
              w-3
              rounded-full
              bg-yellow-400
              " />
  
              <span className="
              h-3
              w-3
              rounded-full
              bg-green-400
              " />
  
  
            </div>
  
  
  
            <div
              className="
              grid
              lg:grid-cols-4
              min-h-[420px]
              "
            >
  
  
              {/* Sidebar */}
  
              <aside
                className="
                border-r
                p-6
                hidden
                lg:block
                "
              >
  
                <div className="
                font-bold
                "
                >
  
                Agency OS
  
                </div>
  
  
                <div className="
                mt-8
                space-y-4
                text-sm
                text-gray-500
                "
                >
  
                  <p>Dashboard</p>
  
                  <p>Clients</p>
  
                  <p>Projects</p>
  
                  <p>Tasks</p>
  
                  <p>Invoices</p>
  
                  <p>Settings</p>
  
  
                </div>
  
  
              </aside>
  
  
  
  
              {/* Content */}
  
              <div
                className="
                lg:col-span-3
                p-8
                "
              >
  
  
                <h3
                  className="
                  text-2xl
                  font-semibold
                  "
                >
  
                  Agency Overview
  
                </h3>
  
  
                <div
                  className="
                  mt-6
                  grid
                  md:grid-cols-3
                  gap-5
                  "
                >
  
                  {
                    [
                      "Revenue",
                      "Projects",
                      "Team Members"
                    ].map(item=>(
  
  
                      <div
                        key={item}
                        className="
                        rounded-2xl
                        bg-gray-100
                        p-5
                        "
                      >
  
                        <p
                          className="
                          text-gray-500
                          text-sm
                          "
                        >
  
                        {item}
  
                        </p>
  
  
                        <p
                          className="
                          mt-3
                          text-3xl
                          font-bold
                          "
                        >
  
                        124
  
                        </p>
  
  
                      </div>
  
  
                    ))
                  }
  
  
                </div>
  
  
  
  
                <div
                  className="
                  mt-8
                  h-48
                  rounded-2xl
                  bg-gray-100
                  "
                />
  
  
              </div>
  
  
            </div>
  
  
          </div>
  
  
        </div>
  
  
      </section>
  
  
    );
  
  }
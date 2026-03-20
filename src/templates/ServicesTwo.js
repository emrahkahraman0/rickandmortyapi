import Image from "next/image";

function ServicesTwo() {
  return (
    <>
      <div id="services_two">
        <div className="container">
          <h6>Service Matrix: Finding the Right Fit</h6>
          <div className="services_two row row-cols-xl-4 row-cols-lg-3 row-cols-md-2 row-cols-sm-2">
            <div className="services_two_item">
              <div className="col">
                <Image src="/icon-3.png" width={60} height={60} alt="Icon" />
                <h5>Comprehensive Overview</h5>
              </div>
            </div>
            {/*services_two_item*/}
            <div className="services_two_item">
              <div className="col">
                <Image src="/icon-3.png" width={60} height={60} alt="Icon" />
                <h5>Comprehensive Overview</h5>
              </div>
            </div>
            {/*services_two_item*/}
            <div className="services_two_item">
              <div className="col">
                <Image src="/icon-3.png" width={60} height={60} alt="Icon" />
                <h5>Comprehensive Overview</h5>
              </div>
            </div>
            {/*services_two_item*/}
            <div className="services_two_item">
              <div className="col">
                <Image src="/icon-3.png" width={60} height={60} alt="Icon" />
                <h5>Comprehensive Overview</h5>
              </div>
            </div>
            {/*services_two_item*/}
          </div>
          {/*services_two*/}
        </div>
        {/*container*/}
      </div>
      {/*services_two#*/}
    </>
  );
}

export default ServicesTwo;

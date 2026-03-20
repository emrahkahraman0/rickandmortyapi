import Image from "next/image";

function ServicesOne() {
  return (
    <>
      <div id="services_one">
        <div className="container">
          <h6>Harmonizing Voices: Symphony of Collaboration</h6>
          <div className="services_one">
            <div className="services_one_item">
              <Image src="/icon-1.png" width={40} height={40} alt="Icon" />
              <h5>Personalized Beauty</h5>
            </div>
            {/*services_one_item*/}
            <div className="services_one_item">
              <Image src="/icon-2.png" width={40} height={40} alt="Icon" />
              <h5>Personalized Beauty</h5>
            </div>
            {/*services_one_item*/}
            <div className="services_one_item">
              <Image src="/icon-1.png" width={40} height={40} alt="Icon" />
              <h5>Personalized Beauty</h5>
            </div>
            {/*services_one_item*/}
            <div className="services_one_item">
              <Image src="/icon-2.png" width={40} height={40} alt="Icon" />
              <h5>Personalized Beauty</h5>
            </div>
            {/*services_one_item*/}
            <div className="services_one_item">
              <Image src="/icon-1.png" width={40} height={40} alt="Icon" />
              <h5>Personalized Beauty</h5>
            </div>
            {/*services_one_item*/}
          </div>
          {/*services_one*/}
        </div>
        {/*container*/}
      </div>
      {/*services_one#*/}
    </>
  );
}

export default ServicesOne;

import Banner from "./Banner";
import NewPlant from "./NewPlant";
import { useLoaderData } from "react-router";
import MistakeSection from "./MistakeSection";
import FriendlyTree from "./FriendlyTree";

const Home = () => {
  const data = useLoaderData();
  // const [theme, setTheme] = useState("bg-white");
  // const changeTheme = () => {
  //   if (theme === "bg-white") {
  //     setTheme("bg-black");
  //   } else {
  //     setTheme("bg-white");
  //   }
  // };
  return (
    <div>
      {/* Slider Section */}
      <section className="mb-25">
        <Banner></Banner>
      </section>
      {/* New Plants Section */}
      <section className="mb-24 w-10/12 mx-auto">
        <NewPlant data={data}></NewPlant>
      </section>
      <section>
        <MistakeSection></MistakeSection>
      </section>
      <section>
        <FriendlyTree></FriendlyTree>
      </section>
    </div>
  );
};

export default Home;

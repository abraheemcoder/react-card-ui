import ApplyButton from "./ApplyButton";
import SaveButton from "./SaveButton";
import Tag from "./Tag";

const Card = ({
  brandLogo,
  company,
  PostTime,
  role,
  tag1,
  tag2,
  pay,
  location,
}) => {
  return (
    // Card
    <div className="bg-white rounded-3xl w-75 h-87.5 p-5 flex flex-col justify-between">
      {/* Top Section */}
      <section className="flex justify-between">
        {/* Brand logo */}
        <img
          className="w-12 h-12 p-1 text-[8px] font-bold border border-solid border-[#dadada] rounded-full object-contain"
          src={brandLogo}
          alt={company}
        />
        {/* Save button */}
        <SaveButton />
      </section>
      {/* Center Section */}
      <section className="mb-8">
        <div className="flex gap-1 items-center">
          <h2 className="text-[20px] font-bold">{company}</h2>
          <p className="text-[14px]">{PostTime}</p>
        </div>
        {/* Job Role */}
        <h1 className="text-[26px] text-base/7 my-2 font-bold">{role}</h1>
        {/* Tags */}
        <div className="flex gap-2">
          <Tag tag={tag1} />
          <Tag tag={tag2} />
        </div>
      </section>
      {/* Bottom Section */}
      <section className="flex justify-between items-center pt-2.5 border-t border-solid border-[#dadada80]">
        {/* Bottom Right Area */}
        <div>
          <p className="text-[18px]">{pay}</p>
          <p className="text-[14px]">{location}</p>
        </div>
        {/* Apply Button */}
        <ApplyButton />
      </section>
    </div>
  );
};

export default Card;

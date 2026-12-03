import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBookmark as faBookmarkSolid } from "@fortawesome/free-solid-svg-icons";
import { faBookmark as faBookmarkRegular } from "@fortawesome/free-regular-svg-icons";
import { useState } from "react";

const SaveButton = () => {
  const [isSaved, setIsSaved] = useState(false);
  return (
    <button
      className="bg-[#dadada80] hover:bg-[#dbdbdb] w-21 h-8 px-1.5 font-bold rounded-md cursor-pointer"
      onClick={() => setIsSaved(!isSaved)}
    >
      {isSaved ? "Saved" : "Save"}
      <FontAwesomeIcon icon={isSaved ? faBookmarkSolid : faBookmarkRegular} />
    </button>
  );
};

export default SaveButton;

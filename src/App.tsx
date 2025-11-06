import { useState } from "react";
import { useTodo } from "./store/useTodo";
import { v4 as uuidv4 } from "uuid";

import trash from "./media/trash.png";
import edit from "./media/edit.png";

function App() {
  const { todo, setTodo, clearAllItem, clearOneItem, editInput } = useTodo();
  // const [cleari, setcleari] = useState(false);
  const [Titel, setTitel] = useState("");
  const [editTitelIn, setEditTitelIn] = useState<string | null>(null);

  console.log(Titel);
  return (
    <>
      <div className="w-full h-full bg-[#f1f5f8] flex justify-center items-center">
        <div className="w-[590px] h-auto bg-[#fff] rounded-[10px] flex flex-col justify-center items-center gap-[40px]">
          <h3 className="text-[28px]">Grocery Bud</h3>

          <form
            className="flex  "
            onSubmit={(e) => {
              e.preventDefault();
              setTodo({ id: uuidv4(), title: Titel });
              setTitel("");
            }}
          >
            <input
              value={Titel}
              onChange={(e) => {
                setTitel(e.target.value);
              }}
              type="text"
              placeholder="e.g. bread"
              className="w-[416px] p-[8px] rounded-l-[10px] bg-[#f1f5f8]"
            />

            <button
              className="px-[20px] bg-[#49a6e9] rounded-r-[10px]"
              type="submit"
            >
              Submit
            </button>
          </form>

          <div className="flex flex-col  w-[85%]">
            {todo.map((item) => (
              <ul
                key={item.id}
                className=" w-[100%] flex flex-col justify-center items-center mb-[10px] "
              >
                <li className="  w-full h-[32px] flex flex-row items-center gap-[10px] justify-between hover:bg-gray-300 duration-300 ease-out rounded-[8px] px-[10px]">
                  <div className="">{item.title}</div>

                  <div className=" flex flex-row-reverse justify-center items-center gap-[3px]">
                    <img
                      className="w-[20px] h-[20px] cursor-pointer"
                      src={trash}
                      alt=""
                      onClick={() => {
                        clearOneItem(item.id);
                      }}
                    />

                    <img
                      className="w-[22px] h-[22px] cursor-pointer"
                      src={edit}
                      alt=""
                      onClick={() => {
                        setEditTitelIn(item.id);
                        setTitel(item.title);
                      }}
                    />
                  </div>
                </li>
              </ul>
            ))}

            {todo.length > 0 && (
              <div className="flex justify-center mb-[20px]">
                <button
                  className="text-[red] cursor-pointer"
                  onClick={() => {
                    clearAllItem();
                    // setcleari(true);
                  }}
                >
                  Clear Items
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

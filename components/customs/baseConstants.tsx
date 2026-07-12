const CurrentDate = () => {
    //const cD = new Date();
    //return cD.toString();

    //currently testing funcitonality for now
    return "Test";
}

export const TudohPillar_SaveData = "Pillar: " + CurrentDate();

export type tudohType = {
    id: number;
    title: string;
    isDone: boolean;
}


export const defaultTudohPillar = [
    {
      id: 1,
      title: "Todo 1",
      isDone: false,
    },
    {
      id: 2,
      title: "Todo 2",
      isDone: false,
    },
    {
      id: 3,
      title: "Todo 3",
      isDone: false,
    },
    {
      id: 4,
      title: "Todo 4",
      isDone: false,
    },
    {
      id: 5,
      title: "Todo 5",
      isDone: false,
    },
    {
      id: 6,
      title: "Todo 6",
      isDone: false,
    },
    {
      id: 7,
      title: "Todo 7",
      isDone: false,
    }
   
]



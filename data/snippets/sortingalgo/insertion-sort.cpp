else if (CurrentSort == ESortType::INSERTION)
{
    //temp array
    auto* TempArray = new uint16[AllTiles.Num()];

    for (int i = 0; i < AllTiles.Num(); i++)
        TempArray[i] = AllTiles[i]->GetTileIndex();

    //temp key for current item
    int Key, j;

    for (int i = 1; i < AllTiles.Num(); i++)
    {
        //setting key
        Key = TempArray[i];

        //setting inner loop item index
        j = i - 1;

        //cheking item [0, 1,...j] with key
        //if item j index is greater than key
        //add j item to j + 1 index
        while (j >= 0 && TempArray[j] > Key)
        {
            //add tiles to array for visualization
            TempArrayTiles.Add(AllTiles[j + 1]);
            TempArrayIndexNew.Add(TempArray[j]);
            TempArrayPosition.Add(FindLocationOfIndex(TempArray[j]));

            TempArray[j + 1] = TempArray[j];

            j = j - 1;

        }

        //loop break if j item is smaller than key
        //then add key to j + 1 index

        //add tiles to array for visualization
        TempArrayTiles.Add(AllTiles[j + 1]);
        TempArrayIndexNew.Add(Key);
        TempArrayPosition.Add(FindLocationOfIndex(Key));

        TempArray[j + 1] = Key;
    }
}

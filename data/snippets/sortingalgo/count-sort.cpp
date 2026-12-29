void ATileManager::CountSort()
{
    //set first element as max
    int Max = AllTiles[0]->GetTileIndex();

    //find max element from array
    for (int i = 1; i < AllTiles.Num(); i++)
    {
        if (AllTiles[i]->GetTileIndex() > Max)
            Max = AllTiles[i]->GetTileIndex();
    }

    //set first element as min
    int Min = AllTiles[0]->GetTileIndex();

    //find min element from array
    for (int i = 1; i < AllTiles.Num(); i++)
    {
        if (AllTiles[i]->GetTileIndex() < Min)
            Min = AllTiles[i]->GetTileIndex();
    }

    //get range
    int Range = Max - Min + 1;

    //create new count array
    TArray<int> Count;

    //create new temp array
    auto* TempArray = new int[AllTiles.Num()];

    //add 0 in count Tarray, to create Tarray of range number of element
    for (int i = 0; i <= Range; i++)
    {
        Count.Add(0);
    }

    //store count of each element inside count array
    for (int i = 0; i < AllTiles.Num(); i++)
    {
        Count[AllTiles[i]->GetTileIndex() - Min]++;
    }

    //set the count of each index by adding the count of previos index
    for (int i = 1; i < Count.Num(); i++)
    {
        Count[i] += Count[i - 1];
    }

    for (int i = AllTiles.Num() - 1; i >= 0; i--)
    {
        //find i element of main array in count array
        //set position of i in temp array based on position found in count array
        TempArray[Count[AllTiles[i]->GetTileIndex() - Min] - 1] = AllTiles[i]->GetTileIndex();

        //decresing the count of (i - min) element in count array
        Count[AllTiles[i]->GetTileIndex() - Min]--;
    }

    //add tiles for visualization
    for (int i = 0; i < AllTiles.Num(); i++)
    {
        TempArrayTiles.Add(AllTiles[i]);
        TempArrayIndexNew.Add(TempArray[i]);
        TempArrayPosition.Add(FindLocationOfIndex(TempArray[i]));
    }
}

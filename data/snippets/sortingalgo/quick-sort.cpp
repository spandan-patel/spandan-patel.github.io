void ATileManager::QuickSort(int LowIndex, int HighIndex)
{
    if (LowIndex < HighIndex)
    {
        //pivot index, as pivot index is in correct sorted position
        int PivotIndex = Partition(LowIndex, HighIndex);

        //sort array before pivot index
        QuickSort(LowIndex, PivotIndex - 1);

        //sort array after pivot index
        QuickSort(PivotIndex + 1, HighIndex);
    }
}

int ATileManager::Partition(int LowIndex, int HighIndex)
{
    //set pivot at last item
    int PivotIndex = AllTiles[HighIndex]->GetTileIndex();

    //set i index as low index - 1
    //correct index of pivot for now
    int i = LowIndex - 1;

    for (int j = LowIndex; j <= HighIndex - 1; j++)
    {
        //if j item is smaller than pivot, swap j item to i item
        if (AllTiles[j]->GetTileIndex() < PivotIndex)
        {
            //increment low index, i.e increment correct position of pivot
            i++;

            //add tiles for visualization
            TileSwap1.Add(AllTiles[i]);
            TileSwap2.Add(AllTiles[j]);

            //swap items
            SwapTileIndeces(AllTiles[i], AllTiles[j]);
        }
    }

    //now swap pivot to i + 1 index, as i + 1 is correct position of pivot

    //add tiles for visualization
    TileSwap1.Add(AllTiles[i + 1]);
    TileSwap2.Add(AllTiles[HighIndex]);

    //swap items
    SwapTileIndeces(AllTiles[i + 1], AllTiles[HighIndex]);

    //return correct index of pivot
    return (i + 1);
}

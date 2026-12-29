void ATileManager::HeapSort(int Size)
{
    //build heap
    for (int i = (Size / 2) - 1; i >= 0; i--)
        Heapify(Size, i);

    //remove root node one by one from heap
    for (int i = Size - 1; i > 0; i--)
    {
        //move root node to last

        //add tiles for visualization
        TileSwap1.Add(AllTiles[0]);
        TileSwap2.Add(AllTiles[i]);

        //swap items
        SwapTileIndeces(AllTiles[0], AllTiles[i]);

        //call max heapify on reduced heap
        Heapify(i, 0);
    }
}

void ATileManager::Heapify(int Size, int Node)
{
    //Root node as largest
    int Largest = Node;

    int Left = 2 * Node + 1;
    int Right = 2 * Node + 2;

    //if left node is greater than largest, then largest is equal to left node
    if (Left < Size && AllTiles[Left]->GetTileIndex() > AllTiles[Largest]->GetTileIndex())
        Largest = Left;

    //if right node is greater than largest, then largest is equal to right node
    if (Right < Size && AllTiles[Right]->GetTileIndex() > AllTiles[Largest]->GetTileIndex())
        Largest = Right;

    //if largest not root node
    if (Largest != Node)
    {
        //add tiles for visualization
        TileSwap1.Add(AllTiles[Node]);
        TileSwap2.Add(AllTiles[Largest]);

        //swap tiles
        SwapTileIndeces(AllTiles[Node], AllTiles[Largest]);

        //heapify the sub tree
        Heapify(Size, Largest);
    }
}

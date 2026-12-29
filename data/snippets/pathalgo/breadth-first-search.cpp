void UBFS::FindPath(FVector StartPos, FVector TargetPos)
{
    //startPos is character's position
    //get starting tile from startPos
    ATile* StartTile = Grid->GetTileFromWorldPoint(StartPos);

    //targetPos is target's position
    //get target tile from targetPos
    ATile* TargetTile = Grid->GetTileFromWorldPoint(TargetPos);

    //add StartTile to queue
    OpenTileSet.Enqueue(StartTile);
    StartTile->IsVisited = true;

    while (!OpenTileSet.IsEmpty())
    {
        //creating pointer for current tile
        ATile* CurrentTile;

        //setting last element(first added) from queue as current tile
        OpenTileSet.Peek(CurrentTile);

        //add current tile to visited tile array
        VisitedTiles.Add(CurrentTile);

        //removing current tile from queue
        OpenTileSet.Dequeue(CurrentTile);

        //if current tile is target tile, means target is found
        if (CurrentTile == TargetTile)
        {
            //GEngine->AddOnScreenDebugMessage(-1, 50.f, FColor::Red, FString::Printf(TEXT("BFS Target Found")));

            //trace path find path by traversing each parent node starting from target tile to start tile
            TracePath(StartTile, TargetTile);

            //exit loop as target is found
            return;
        }

        //if target not found
        //traverse through each neighbour tiles of current tile
        for (ATile* NeighbourTile : Grid->GetNeighbourTiles(CurrentTile))
        {
            //if neighbour tile is not blocked
            if (!NeighbourTile->Walkable)
                continue;

            //if neighbour tile not visited
            if (!NeighbourTile->IsVisited)
            {
                //set current tile as parent tile for neighbour tile
                NeighbourTile->ParentTile = CurrentTile;

                //add neighbour tile in queue
                OpenTileSet.Enqueue(NeighbourTile);
                //marked neighbour tile as visited
                NeighbourTile->IsVisited = true;
            }
        }
    }
}

//find path method start
void UDFS::FindPath(FVector StartPos, FVector TargetPos)
{
    //startPos is character's position
    //get starting tile from startPos
    ATile* StartTile = Grid->GetTileFromWorldPoint(StartPos);

    //targetPos is target's position
    //get target tile from targetPos
    ATile* TargetTile = Grid->GetTileFromWorldPoint(TargetPos);

    //recursive method to check all tiles starting from Start Tile(first param) as current tile
    RecursiveCheck(StartTile, StartTile, TargetTile);
}
//find path method end

//recursive check method start
void UDFS::RecursiveCheck(ATile* CurrentTile, ATile* StartTile, ATile* TargetTile)
{
    //add CurrentTile to stack
    OpenTileStack.Push(CurrentTile);
    CurrentTile->IsVisited = true;

    //add current tile to visited tile array
    VisitedTiles.Add(CurrentTile);

    //if current tile is target tile, means target is found
    if (CurrentTile == TargetTile)
    {
        //DrawDebugSphere(GetWorld(), CurrentTile->WorldPosition, Grid->TileRadius * 1.2f, 5, FColor::Blue, true, -1, 0, 1.0f);
        //GEngine->AddOnScreenDebugMessage(-1, 50.f, FColor::Red, FString::Printf(TEXT("DFS Target Found")));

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

            //marked neighbour tile as visited
            NeighbourTile->IsVisited = true;

            //recursive check to find target in all neighbours
            RecursiveCheck(NeighbourTile, StartTile, TargetTile);
        }
    }

    //remove top tile from stack
    OpenTileStack.Pop();
}
//recursive check method end

void ATileManager::ShuffleTiles()
{
    //set seed value form randinit
    FMath::RandInit(SeedNumber);

    for (int i = AllTiles.Num() - 1; i > 0; i--)
    {
        //get random number between 0 and i
        int j = FMath::Rand() % (i + 1);

        //swap tile position and index
        SwapTiles(AllTiles[i], AllTiles[j]);
    }

    //TempArray = AllTiles;
}

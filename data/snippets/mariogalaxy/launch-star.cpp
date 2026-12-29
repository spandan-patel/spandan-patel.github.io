void ALaunchingStart::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);

    //when player touch the start, start moving player along spline
    if (PlayerTarget != nullptr && bCanMoveActor)
    {
        //calculating time for getting distance of spline from starting point, based on time to complete spline path
        float CurrentSplineTime = (GetWorld()->GetTimeSeconds() - StartTime) / TimeToCompletePath;

        //getting current distance on spline from time
        float Distance = SplinePath->GetSplineLength() * CurrentSplineTime;

        //getting current position on spline from distance
        FVector Position = SplinePath->GetLocationAtDistanceAlongSpline(Distance, ESplineCoordinateSpace::World);

        //getting current direction on spline from distance
        FVector Direction = SplinePath->GetDirectionAtDistanceAlongSpline(Distance, ESplineCoordinateSpace::Local);

        //setting player position on spline
        PlayerRootPoint->SetWorldLocation(Position);

        //setting player forward vector in spline direction
        FRotator NewRotator = UKismetMathLibrary::MakeRotFromX(Direction);
        PlayerRootPoint->SetWorldRotation(NewRotator);

        //Player about to reach end
        if (CurrentSplineTime >= 0.90f && PlayerTarget->IsStartedRolling == false)
            PlayerTarget->IsStartedRolling = true;

        //Player reach the end
        if (CurrentSplineTime >= 1.0f)
        {
            bCanMoveActor = false;

            //dettach Player from scene component of star actor
            PlayerTarget->RemoveFromRoot();

            //this method will start applying physical velocity to player, for spherical gravity
            PlayerTarget->EndOfSplineFollow();
        }
    }

}

//Player touch the star
void ALaunchingStart::OnStarBeginOverlap(UPrimitiveComponent* OverlappedComp, AActor* OtherActor, UPrimitiveComponent* OtherComp, int32 OtherBodyIndex, bool bFromSweep, const FHitResult& SweepResult)
{
    if ((OtherActor != nullptr) && (OtherActor != this) && (OtherComp != nullptr))
    {
        if (OtherActor != Cast<AMarioGalaxyPawn>(OtherActor))
            return;

        PlayerTarget = Cast<AMarioGalaxyPawn>(OtherActor);

        PlayerTarget->AttachPlayerToStar();

        //attach player to scene component of star actor, this "PlayerRootPoint" component will follow the spline path
        FAttachmentTransformRules TransformRules = FAttachmentTransformRules(EAttachmentRule::SnapToTarget, EAttachmentRule::SnapToTarget, EAttachmentRule::KeepWorld, true);

        PlayerTarget->AttachToComponent(PlayerRootPoint, TransformRules);

        //GEngine->AddOnScreenDebugMessage(-1, 1.f, FColor::Orange, FString::Printf(TEXT("Collision Occured")));

        //Pull back the player actor
        //PullBack(); call launch() inside PullBack

        LaunchPlayer();
    }
}

void ALaunchingStart::LaunchPlayer()
{
    //get time when player touch the star
    StartTime = GetWorld()->GetTimeSeconds();

    //this bool will trigger Tick to move player along spline
    bCanMoveActor = true;
}

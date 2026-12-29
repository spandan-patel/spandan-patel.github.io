void AMarioGalaxyPawn::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);

    //return if player is not in normal state
    if (CurrentState != EPlayerState::NORMAL)
        return;

    else
    {
        //Rotation from current location to Planet's center
        FRotator NewRotation = UKismetMathLibrary::FindLookAtRotation(CurrentPlanet->GetActorLocation(), GetActorLocation());

        SetActorRotation(UKismetMathLibrary::MakeRotFromZX(UKismetMathLibrary::GetForwardVector(NewRotation), GetActorForwardVector()));

        //Applying Physics velocity to Player
        CharacterCollision->SetPhysicsLinearVelocity(UKismetMathLibrary::GetForwardVector(NewRotation) * GravityForce, true);

        //Setting Input vector for turning Player mesh and animation
        InputVector = FVector(ForwardInputValue, RightInputValue, 0.0f);

        //if input vector is 0, then return, else rotate player mesh
        if (InputVector.Size() == 0.0f)
            return;

        FRotator NewInputRotation(0.0f, FollowCamera->GetRelativeRotation().Yaw + (InputVector.Rotation().Yaw - 90.0f), 0.0f);

        CharacterMesh->SetRelativeRotation(NewInputRotation);

        //Clamp Physical Velocity for running around in same speed for all direction
        FVector CurrentVelocity = CharacterCollision->GetPhysicsLinearVelocity().GetClampedToSize(MinimumVelocity, MaximumVelocity);

        //GEngine->AddOnScreenDebugMessage(-1, 1.f, FColor::Orange, FString::Printf(TEXT("%f"), CurrentVelocity.Size()));

        CharacterCollision->SetPhysicsLinearVelocity(CurrentVelocity);
    }
}

void AMarioGalaxyPawn::MoveForward(float Value)
{
    if (CurrentState != EPlayerState::NORMAL)
        return;

    /*FRotator NewRotation(0.0f, FollowCamera->GetRelativeRotation().Yaw + (-90.0f * Value), 0.0f);

    CharacterMesh->SetRelativeRotation(NewRotation);*/

    //setting input value for input vector
    ForwardInputValue = Value;

    //adding physical velocity for forward movement
    FVector Move = CharacterCollision->GetForwardVector() * Value * Acceleration;
    CharacterCollision->SetPhysicsLinearVelocity(Move, true);

    //CharacterCollision->GetPhysicsLinearVelocity();

    //GEngine->AddOnScreenDebugMessage(-1, 5.f, FColor::Orange, FString::Printf(TEXT("%s"), *CharacterCollision->GetPhysicsLinearVelocity().ToString()));
}

void AMarioGalaxyPawn::MoveRight(float Value)
{
    if (CurrentState != EPlayerState::NORMAL)
        return;

    /*FRotator NewRotation(0.0f, FollowCamera->GetRelativeRotation().Yaw + (180.0f * Value), 0.0f);

    CharacterMesh->SetRelativeRotation(NewRotation);*/

    //setting input value for input vector
    RightInputValue = Value;

    //adding physical velocity for right movement
    FVector Move = CharacterCollision->GetRightVector() * Value * Acceleration;
    CharacterCollision->SetPhysicsLinearVelocity(Move, true);
}

void AMarioGalaxyPawn::Jump()
{
    if (!CanJump || CurrentState != EPlayerState::NORMAL)
        return;

  	MaximumVelocity = 2000.0f;

    //adding physical velocity for jump
    FVector Move = CharacterCollision->GetUpVector() * JumpForce * Acceleration;
    CharacterCollision->SetPhysicsLinearVelocity(Move, true);
}

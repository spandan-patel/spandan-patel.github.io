void AFlock::Tick(float DeltaTime)
{
    Super::Tick(DeltaTime);

    for(AFlockAgent* Agent : AllAgents)
    {
        //get all actor around "Agent" actor
        TArray<FTransform> Context = GetNearByActors(Agent);

        //calculating cohision,alignment,avoidance based on near by actors
        FVector Move = BehaviourComponent->CalculateMove(Agent, Context, this);

        Move *= DriveFactor;

        //limit the speed of agent over maxspeed
        if (Move.SizeSquared() > SquareMaxSpeed)
        {
            Move = Move.GetClampedToSize(0.0f, 1.0f) * MaxSpeed;
        }

        FRotator Rotate = BehaviourComponent->CalculateRotate(Agent, Context, this);

        Agent->Move(Move, DeltaTime, Rotate);
    }
}

//basic sphere overlap to find all actors inside sphere
TArray<FTransform> AFlock::GetNearByActors(class AFlockAgent* Agent)
{
    TArray<FTransform> Context;

    TArray<AActor*> ContextActors;

    TArray<TEnumAsByte<EObjectTypeQuery>> ObjectTypesForSphere;
    ObjectTypesForSphere.Add(UEngineTypes::ConvertToObjectType(ECollisionChannel::ECC_WorldDynamic));

    UClass* SeekAgent = AActor::StaticClass();

    TArray<AActor*> IgnoreActors;
    IgnoreActors.Add(Agent);

    UKismetSystemLibrary::SphereOverlapActors(GetWorld(), Agent->GetActorLocation(), NeighbourRadius, ObjectTypesForSphere, SeekAgent, IgnoreActors, ContextActors);

    for (AActor* CollisionActor : ContextActors)
    {
        Context.Add(CollisionActor->GetActorTransform());
    }

    return Context;
}

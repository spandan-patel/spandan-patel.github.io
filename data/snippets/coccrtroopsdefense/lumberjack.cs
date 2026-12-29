//ohter code as any troops, just below method is overridden
public override void TakeDamage(float damage)
{
    base.TakeDamage(damage);

    if(damage >= health && !alreadyDamageDealt)
    {
        alreadyDamageDealt = true;

        Vector3 spellPos = new Vector3(transform.position.x, 0.01f, transform.position.z);
        GameObject rage = Instantiate(rageSpell, spellPos, Quaternion.identity) as GameObject;
    }
}

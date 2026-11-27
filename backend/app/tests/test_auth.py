from app.core.security import hash_password, verify_password


def test_password_hash_is_not_plaintext_and_verifies():
    encoded = hash_password("a-secure-password")

    assert encoded != "a-secure-password"
    assert verify_password("a-secure-password", encoded)
    assert not verify_password("wrong-password", encoded)
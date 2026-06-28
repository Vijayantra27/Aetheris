from .conftest import client


def test_auth():

    response = client.get("/auth/")

    assert response.status_code == 200
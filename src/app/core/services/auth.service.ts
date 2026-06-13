import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { environment } from '../../../environments/environment';
import { LoginResponse } from '../models/login-response';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    private apiUrl = environment.apiUrl;

    constructor(private http: HttpClient) {}

    login(email: string, password: string): Observable<LoginResponse> {
        return this.http.post<LoginResponse>(
            `${this.apiUrl}/auth/login`,
            {
                email,
                password
            }
        );
    }

    register(name: string, email: string, password: string, idrol: number): Observable<any> {
        return this.http.post<any>(
            `${this.apiUrl}/auth/register`,
            {
                name,
                email,
                password,
                idrol
            }
        );
    }

    saveToken(token: string): void {
        localStorage.setItem('token', token);
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    getUser(): { userId: number; email: string; rolId: number } | null {
        const token = this.getToken();
        if (!token) return null;
        try {
            const payloadBase64 = token.split('.')[1];
            const payloadJson = atob(payloadBase64.replace(/-/g, '+').replace(/_/g, '/'));
            const payload = JSON.parse(payloadJson);
            return {
                userId: Number(payload.userId),
                email: payload.sub,
                rolId: Number(payload.rolId)
            };
        } catch (e) {
            console.error('Error decoding token', e);
            return null;
        }
    }

    isLoggedIn(): boolean {
        return this.getToken() !== null;
    }

    logout(): void {
        localStorage.removeItem('token');
    }
}